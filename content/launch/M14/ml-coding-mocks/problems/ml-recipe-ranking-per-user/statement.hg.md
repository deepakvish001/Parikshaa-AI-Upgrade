Naapo ki recipe app ke scores khuli rows ko baaki se kitna upar rakhte hain: saari rows par, aur har person ka rows se weighted.

**`order_quality(score, label, person)` likho.** Length `n` ke teen 1-D arrays: `label` khola to 1, nahi to 0; `person` mein whole numbers kisi bhi order mein, gaps ke saath.

(Khuli row, na khuli row) ke pair ki keemat 1 agar khuli row ka score zyada, 0.5 barabar ho, warna 0. $P$ khuli aur $N$ baaki rows ho to:

$$A = \frac{\text{sum of the worth of all pairs}}{P \cdot N}$$

Phir har person $u$ ka $A_u$ sirf uski rows se nikaalo aur uski rows $n_u$ se weight do:

$$G = \frac{\sum_u n_u A_u}{\sum_u n_u}$$

- Jiski saari rows 1 hon ya saari 0, uska koi pair nahi: **dono** sums se bahar.
- Saari rows ka ek hi label ho to pehla jawab `-1`.
- Kisi person ka pair na ho to doosra `-1`.

**$A$, phir $G$ return karo.** 50,000 rows aur hazaaron persons ho sakte hain. Inputs ko mat badalna.
