Wo constant baseline nikaalo jisse policy-gradient estimate sabse kam hilta hai, aur uske saath aur bina variance.

**`quietest(share, scores, points)` likho.** `share` mein `m` marks ke chances $w_s$ hain; `scores` aur `points` `(m, k)` hain. Mark $s$ se:

$$\pi_{s,a} = \frac{\exp(z_{s,a})}{\sum_j \exp(z_{s,j})}$$

aur throw $a$ hamesha $r_{s,a}$ kamaata hai. Ek throw ek lesson deta hai, shape `(m, k)`:

$$g(s, a) = (r_{s,a} - b) \cdot \nabla_z \log \pi_{s,a}$$

$b$ saare marks ke liye ek baseline (**par score**) hai. Ye average lesson nahi badalta, sirf uska uchhalna:

$$V(b) = \mathbb{E}\|g\|^2 - \|\mathbb{E}\,g\|^2$$

$\|\cdot\|^2$ saari `m · k` entries ke squares ka jod hai; mean random mark aur throw par hai.

**Teen numbers return karo:** sabse chhote $V(b)$ wala $b$, phir $V(0)$, phir us $b$ par $V$. Saare marks aur throws par exact mean lo; kuch random draw mat karo. `k` 1 ho to har lesson zero hai: teeno ke liye 0 do. Inputs ko mat badalna.
