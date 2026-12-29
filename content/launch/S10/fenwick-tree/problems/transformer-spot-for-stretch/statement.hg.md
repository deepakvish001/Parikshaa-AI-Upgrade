Gharon ki range ke transformer ke liye sabse achha ghar chuno.

- `n` ghar sadak par hain. Ghar `i` shuru se `p[i]` metre par hai (strictly increasing) aur load `w[i]` hai, jo `0` bhi ho sakta hai.
- Gharon `l..r` ka transformer **unme se kisi ek par** lagna chahiye. Ghar `s` par lagao to loss hai `i` = `l` se `r` tak `w[i] · |p[i] − p[s]|` ka sum.

`q` messages hain:

- `1 i x`: ghar `i` ka load `x` ho jaata hai.
- `2 l r`: `l..r` me sabse kam loss wala ghar `s` dhundo; tie ho to **sabse left wala**.

**Har type 2 message ke liye `s` aur loss print karo.** Function `transformerSpots(n, place, load, ops)` likho (Python aur C me: `transformer_spots`).
