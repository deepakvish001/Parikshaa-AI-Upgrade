`Scoreboard` likho, jo cricket innings ball by ball khele aur over khatam hone par summary lautaye.

Batters aane ke order mein `1, 2, 3, ...` hain; `1` pehli ball khelta hai, `2` doosre end par. `Ball` hai `variant<Run, Wide, NoBall, Out>`; `Run`, `Wide`, `NoBall` mein `int runs`. `using Over = tuple<int, int, int, int>;` hai (over number, score, wickets, striker).

- `Scoreboard(int limit)`: `limit` wickets girne par innings band.
- `optional<Over> bowl(const Ball& ball)`: summary tabhi jab ye ball over poora kare aur innings khuli ho.
- `bool closed() const`
- `tuple<int, int, int, int> result() const`: (score, wickets, legal balls, striker).

Rules:
- `Run r`: `r` runs, legal. `r` odd ho to batters ends badalte hain.
- `Wide r`: `1 + r`, odd `r` par swap, legal **nahi**.
- `NoBall r`: `1 + r`, odd `r` par swap, legal nahi; agli legal ball free hit. Wide ise kharch nahi karti.
- `Out`: legal. Free hit par kuch nahi; warna wicket girta hai aur naya batter striker ki jagah leta hai.
- Har 6 legal balls ke baad ends badalte hain; summary uske baad ka striker dikhati hai.
- Band innings aage ki balls ignore karti hai.
