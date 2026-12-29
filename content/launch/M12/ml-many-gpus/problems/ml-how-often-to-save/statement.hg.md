Lambi training job me, jahan machines fail ho sakti hain, do saves (checkpoints) ke beech kitna kaam karein, ye tay karo.

Saare times ghanton me.

- Job **pieces** me hota hai. Piece `x` ghante kaam aur phir `save` ghante saving hai. Dono khatam hon to piece hamesha ke liye safe.
- Piece chalte hue (kaam ya saving) agle failure tak ka time random aur mean `fail` wala exponential hai. `s` ghante nikaalne ki chance $e^{-s / \text{fail}}$ hai. Pichhli kismat se kuch nahi badalta.
- Failure chalta piece phenk deta hai. Phir `restart` ghante, jisme kuch fail nahi ho sakta, aur wahi piece shuru se.

$E(x)$ wo expected ghante hain, saare failures aur restarts samet, jab tak `x` ghante kaam wala piece safe ho. `x` ka **slowdown** $E(x) / x$ hai.

**`plan_saves(work, fail, save, restart)` likho.** Chaaron `q` length ke 1-D float arrays hain; position `i` job `i` ki. Har job ke liye return karo:

1. sabse kam slowdown wala gap `x > 0` (koi bhi real number),
2. wo sabse kam slowdown,
3. jab job me kul `work` ghante kaam ho, to **barabar** pieces ki best whole ginti `n ≥ 1`: har piece me `work / n` ghante kaam aur apna save, aakhri me bhi,
4. us `n` ke saath poore job ke expected ghante.

Do ginti ka kharch barabar ho to chhoti lo. Inputs ko mat badalna.

Function ke aas paas ka program jobs padhta hai aur result print karta hai.
