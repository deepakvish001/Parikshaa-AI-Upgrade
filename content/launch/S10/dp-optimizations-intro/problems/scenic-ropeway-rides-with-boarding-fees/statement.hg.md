Station `1` se station `n` tak sabse bade total score ke saath jao.

- `n` stations line me hain. Station `i` ki height `h[i]` hai.
- Station `i` se aage wale station `j` tak ride kar sakte ho agar `j − i ≤ k`.
- Ride `|h[j] − h[i]|` deti hai, chahe upar jaaye ya neeche. `j` par utarne par fee `f[j]` dete ho.
- To ek ride `|h[j] − h[i]| − f[j]` jodti hai.

**Sabse bada total score batao.** Ye negative ho sakta hai.

Function `scenicScore(n, k, h, f)` likho (Python aur C me: `scenic_score`).
