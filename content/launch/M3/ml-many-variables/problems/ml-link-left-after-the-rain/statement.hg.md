Baarish wale din dukaan zyada chhate bechti hai, aur baarish wale din trains late hoti hain. Isliye chhaton ki bikri aur trains ki deri saath badhti hain, jabki koi doosre ki wajah nahi. Baarish ko **fix** kar do to ye jod gayab hona chahiye. City office ke paas `n` dino ke aise `d` columns hain aur wo har pair ke liye poochta hai: baaki **saare** columns fix hon to kitna jod bachta hai?

Pehle columns ko ek scale par lao. Column $j$ ka mean $m_j$ aur standard deviation $s_j$ hai (divisor `n`), to lo

$$u_{kj} = \frac{x_{kj} - m_j}{s_j}$$

Jis column ki saari values barabar hon wo zeros ka column ban jaata hai. Phir `d` by `d` matrix banao

$$K = \frac{1}{n} U^\top U + \lambda I$$

Yahan $U$ mein values $u_{kj}$ hain, $I$ identity matrix hai, aur $\lambda > 0$ ek chhota diya hua number hai. Isi se neeche ka sab kuch hamesha mumkin rehta hai, chahe din columns se kam hon.

Ab do alag columns $i$ aur $j$ lo. Maano $p = \{i, j\}$, aur $r$ baaki saare columns. $K$ mein se chaar blocks kaato: jaise $K_{pr}$ mein $p$ ki rows aur $r$ ke columns hain. Baaki columns fix hone par pair ka jo bachta hai wo 2 by 2 matrix hai

$$B = K_{pp} - K_{pr} K_{rr}^{-1} K_{rp}$$

aur $i$ aur $j$ ke beech **bacha hua jod** hai

$$\frac{B_{12}}{\sqrt{B_{11} B_{22}}}$$

`d` = 2 ho to baaki columns hain hi nahi, aur $B$ khud $K$ hai.

**`links_left(X, lam)` likho.** `X` 2-D float array hai, ek row ek din aur ek column ek cheez, aur `lam` $\lambda$ hai. Saare pairs ke bache hue jod ka `d` by `d` array return karo, diagonal par `1` ke saath. Input ko mat badalna.

250 columns ho sakte hain, yaani 31,000 se zyada pairs. Har pair ke liye upar ka kaam naye sire se karna bahut dheema hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
