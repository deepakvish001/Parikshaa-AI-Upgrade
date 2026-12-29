`n` chambers ek tree banate hain. Chamber `1` root hai; har doosra chamber `i` ek pipe se chhote number wale chamber `p` se juda hai. Chamber `i` ka clay mark `mark[i]` hai.

Chamber `v` ki **branch** me `v` khud aur wo har chamber hai jiska dhuan `v` se hokar jaata hai (yaani uska subtree).

**Har chamber `v` ke liye uski branch ke barabar mark wale do alag chambers ke beech ke raaste me sabse kam pipes batao.** Agar branch me koi do mark barabar nahi, to jawab `-1` hai.

Function `shortestPipes(n, parent, mark)` likho (Python aur C me: `shortest_pipes`).
