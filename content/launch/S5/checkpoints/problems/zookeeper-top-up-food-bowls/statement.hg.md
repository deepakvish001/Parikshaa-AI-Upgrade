Khaane ke katoron ka aisa dher chalao jisme push, pop aur upar ke `k` katoron me khaana jodna ho.

`q` actions order me hain:

- `1 a`: `a` gram wala naya katora **upar** rakho.
- `2`: upar wala katora hatao aur **uske gram record karo**; dher khaali ho to `-1` record karo.
- `3 k b`: **upar ke `k` katoron me se har ek** me `b` gram jodo. `k` se kam katore hon to har katore ko `b` milta hai. Khaali dher khaali rehta hai.

**Record hue numbers order me lautao.**

Function `bowlLog(kind, a, b)` likho (Python aur C me: `bowl_log`). Action `i` ka type `kind[i]` hai. Type 1 me `a[i]` gram hai aur `b[i]` 0. Type 2 me dono 0. Type 3 me `a[i]` `k` hai aur `b[i]` extra gram. C me function records `taken` me likhta hai aur ginti lautata hai.
