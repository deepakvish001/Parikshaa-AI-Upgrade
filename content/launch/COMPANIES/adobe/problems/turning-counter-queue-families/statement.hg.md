Class `TicketLine` likho: families ki ek queue jise ulta kiya ja sakta hai. Wo khaali shuru hoti hai. Line **ulti** hone par aakhri aadmi sabse aage ho jaata hai. Har command ek line print karti hai.

- `JOIN name k`: family `name` ke `k` log peeche judte hain. Agar sabse peeche wala pehle se `name` family ka hai, to wo naye logon ke saath ek group banta hai. Line me ab kitne log hain, print karo.
- `SERVE k`: aage se `k` logon ko ek ek karke serve karo. **Aakhri** serve hue aadmi ki family ka naam print karo. Line me `k` se kam log hain to `NOT ENOUGH` print karo aur kuch mat badlo.
- `QUIT k`: peeche se `k` log chale jaate hain. Bache logon ki ginti print karo. Line me `k` se kam log hain to `NOT ENOUGH` print karo aur kuch mat badlo.
- `TURN`: line ulti ho jaati hai. Naye aage wale aadmi ki family ka naam print karo, ya `EMPTY`.
- `FRONT`: aage wale group ki family ka naam aur usme logon ki ginti print karo, ya `EMPTY`.

Group ek family ke saath saath khade logon ki sabse lambi line hai. Ek family ke kai alag groups ho sakte hain.

Starter ka `main` commands padhta hai aur tumhare methods call karta hai. `NOT ENOUGH` ke liye `quit` se `-1` aur `serve` se khaali string lautao, aur jahan lage `turn` aur `front` se `EMPTY`.
