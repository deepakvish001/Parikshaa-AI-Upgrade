Patrol car minute `0` se minute `T` tak kitne alag routes chala sakti hai, gino.

- `n` junctions aur `m` **one-way** roads hain. Road apne junction par wapas bhi ja sakti hai.
- Car minute `0` par junction `1` par. **Har** minute theek ek road chalti hai, ek minute me pahunchti hai.
- `k` pairs `t x` hain: minute `t` par junction `x` andhera hai aur car wahan **nahi** honi chahiye. Baaki minutes `x` chalega.

Route = minutes `0, 1, ..., T` ke junctions ka sequence; kahin bhi khatam ho sakta hai. **Routes modulo `10^9 + 7` me gino.**

Function `countRoutes(n, roads, dark, T)` likho (Python aur C me: `count_routes`) jo ye ginti lautaye.
