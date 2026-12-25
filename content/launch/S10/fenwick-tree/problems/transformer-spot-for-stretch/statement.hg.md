Ek sadak ke kinare `n` ghar hain. Ghar `i` shuruaat se `p[i]` metre par hai, aur `p` strictly badhta hai. Uska load `w[i]` units hai, jo `0` bhi ho sakta hai.

Ek transformer gharon `l..r` ko bijli deta hai. Use **inhi me se kisi ghar par** lagana hai. Agar wo ghar `s` par hai, to loss hai `i` = `l` se `r` tak `w[i] · |p[i] − p[s]|` ka sum.

`q` messages hain:
- `1 i x`: ghar `i` ka load `x` ho jata hai.
- `2 l r`: `l..r` me sabse kam loss wala ghar `s` dhoondho. Kai gharon ka loss barabar ho to **sabse baayan** lo.

**Type 2 ke har message ke liye `s` aur loss print karo.** Function `transformerSpots(n, place, load, ops)` likho (Python aur C me: `transformer_spots`).
