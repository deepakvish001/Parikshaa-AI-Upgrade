Class `Batter` likho, jiske runs aur balls **private** hain aur koi getter nahi, to print aur compare ke liye friends chahiye.

- `Batter(string name, long long runs, long long balls)`.
- `void face(int r)`: ek ball aur, `r` runs aur.
- Friend `operator<<` jo `name runs(balls) sr=K` likhe. `K` hai `runs * 100 / balls` neeche round karke, aur koi ball na kheli ho to `0`.
- Friend `const Batter& faster(const Batter& a, const Batter& b)` jo zyada strike rate wala batter de. `runs / balls` ki **exact** values compare karo, round kiya `K` nahi. Bina ball wale ka rate `0`. Barabar ho to `a`.

Program commands padhta hai: `s i` batter `i` print karta hai, `b i r` `face(r)` call karta hai, `f i j` `i` aur `j` ka `faster` print karta hai, aur `v i j` dono ko ek `cout` chain mein `A vs B` likhta hai.
