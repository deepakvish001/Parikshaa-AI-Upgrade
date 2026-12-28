Ring toss ke stall par ek chhota robot ek ek throw se seekhta hai. Throw zameen par bane `m` marks mein se ek se hota hai; mark $s$ ka chance $w_s$ hai. Har mark ke liye robot ke paas `k` scores ki row $z_s$ hai, aur wo throw $a$ is chance se chunta hai:

$$\pi_{s,a} = \frac{\exp(z_{s,a})}{\sum_j \exp(z_{s,j})}$$

Mark $s$ se throw $a$ hamesha $r_{s,a}$ points kamata hai. **Ek** throw ke baad robot `(m, k)` shape ki ye table apna lesson maanta hai:

$$g(s, a) = (r_{s,a} - b) \cdot \nabla_z \log \pi_{s,a}$$

Number $b$ **par score** hai, saare marks ke liye ek hi. Isse ye kabhi nahi badalta ki robot average mein kya seekhta hai, par ye badalta hai ki ek akela lesson kitna uchhalta hai. Uchhal ye hai:

$$V(b) = \mathbb{E}\|g\|^2 - \|\mathbb{E}\,g\|^2$$

Yahan $\|\cdot\|^2$ saari `m · k` entries ke squares ka sum hai, aur mean random mark aur random throw par hai.

**`quietest(share, scores, points)` likho.** `share` mein $w_s$ hain, aur `scores` aur `points` ka shape `(m, k)` hai. Teen numbers return karo: wo par score $b$ jisme $V(b)$ sabse chhota ho, phir $V(0)$, phir us par score par $V$. Ye saare marks aur throws par exact means hain: kuch bhi random mat chuno. Agar `k` 1 hai to har lesson zero hai aur har par score utna hi achha: teeno ke liye 0 return karo. Inputs ko mat badalna.
