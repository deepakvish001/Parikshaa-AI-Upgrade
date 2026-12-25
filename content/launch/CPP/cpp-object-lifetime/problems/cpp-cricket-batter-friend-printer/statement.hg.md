Ek cricket club har batter ke liye ek object rakhta hai. Uske runs aur balls **private** hain, aur koi getter nahi hai.

**Class `Batter` likho**, in members aur friends ke saath:

- `Batter(string name, long long runs, long long balls)`.
- `void face(int r)`: ek ball aur, aur `r` runs aur.
- Ek friend `operator<<` jo `name runs(balls) sr=K` likhta hai. `K` hai `runs * 100 / balls` neeche round karke, aur `0` agar koi ball nahi kheli.
- Ek friend `const Batter& faster(const Batter& a, const Batter& b)` jo zyada strike rate wala batter return karta hai. `runs / balls` ki **exact** value compare karo, round kiya hua `K` nahi. Jisne koi ball nahi kheli uska rate `0` hai. Rate barabar ho to `a` return karo.

Class ke aas paas ka program commands padhta hai: `s i` batter `i` print karta hai, `b i r` `face(r)` call karta hai, `f i j` `i` aur `j` ka `faster` print karta hai, aur `v i j` dono ko ek `cout` chain mein `A vs B` print karta hai.
