Har query ke liye steps ki range chala kar bacha fuel aur kul gira fuel batao.

- Tank me zyada se zyada `C` litre. `n` steps `d[i]` ka plan hai.
  - `d[i] ≥ 0`: `d[i]` litre daalo; jo na samaaye wo **gir jaata hai**.
  - `d[i] < 0`: `-d[i]` litre nikaalo, kam ho to jitna hai.
- `q` operations:
  - `1 i v`: step `i` ab `v` hai;
  - `2 l r x`: tank me `x` litre, phir steps `l` se `r` order me chalte hain.

**Har kind 2 operation ke liye aakhri litres aur kul gira batao.** Ye plan nahi badalta.

Function `tankLog(C, d, ops)` likho (Python aur C me: `tank_log`) jo har kind 2 ke liye jodi `(level, spilled)` lautaye.
