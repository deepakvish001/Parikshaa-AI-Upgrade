Ek colony cricket match ke apne rules hain. Batters ko aane ke order mein number `1, 2, 3, ...` milta hai; `1` pehli ball khelta hai aur `2` doosre end par khada hai. Har ball ek `Ball` hai, yaani `variant<Run, Wide, NoBall, Out>`, jisme `Run`, `Wide` aur `NoBall` mein `int runs` hota hai.

**Class `Scoreboard` likho.** `using Over = tuple<int, int, int, int>;` mein (over number, score, wickets, strike wala batter) hote hain.

- `Scoreboard(int limit)`: `limit` wickets girne par innings band ho jaati hai.
- `optional<Over> bowl(const Ball& ball)`: ek ball khelo. Summary tabhi lautaao jab ye ball over poora kare aur innings abhi khuli ho.
- `bool closed() const`
- `tuple<int, int, int, int> result() const`: (score, wickets, legal balls, strike wala batter).

Rules:

- `Run r` `r` runs deta hai; `r` odd ho to batters ends badalte hain. Ye legal ball hai.
- `Wide r` `1 + r` deta hai, `r` odd ho to ends badalte hain, aur legal **nahi** hai.
- `NoBall r` `1 + r` deta hai, `r` odd ho to ends badalte hain, legal nahi hai, aur agli legal ball ko free hit banata hai. Wide free hit kharch nahi karti.
- `Out` legal ball hai. Free hit par kuch nahi hota. Warna wicket girta hai aur naya batter striker ki jagah leta hai.
- Har 6 legal balls ke baad batters ends badalte hain. Summary us badlaav ke baad wala striker dikhati hai.

Band innings aage ki saari balls ignore karti hai.
