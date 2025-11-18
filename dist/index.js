// src/index.ts
import express from "express";
// src/prismaClient.ts
import { PrismaClient } from "@prisma/client";
export const client = new PrismaClient();
const app = express();
app.use(express.json());
app.post("/signup", async (req, res) => {
    await client.user.create({
        data: {
            username: Math.random().toString(),
            password: Math.random().toString(),
        },
    });
    res.json({ message: "added" });
});
app.get("/", async (req, res) => {
    const users = await client.user.findMany();
    res.json({ users });
});
app.listen(3000, () => console.log("Server running on port 3000"));
//# sourceMappingURL=index.js.map