Ek network bheed ke objects ko masks ki tarah banata hai, aur aksar ek hi object ko kai baar bana deta hai. Neeche is problem ke liye likha gaya ek method section hai. **Ise banao**: har score zyada se zyada ek baar kam hota hai, aur saare scores ek saath kam hote hain. Masks ko seedhe loops mein pixel dar pixel milana sabse bade inputs ke liye bahut dheema hai.

### Setup

Picture mein $P$ pixels hain, sab ek row mein rakhe hue. Network $n$ candidates deta hai, numbers 0 se shuru. Candidate $r$ ki ek class hai, ek confidence $p_r$ hai, aur ek map hai jismein har pixel ke liye 0 se 9 tak ka ek digit hai. Uska **mask** un pixels ka set hai jinka digit kam se kam `cut` hai.

### Method

**Score.** $m_r$ candidate $r$ ke mask mein pixels ki ginti hai aur $D_r$ sirf unhi pixels ke digits ka sum hai. Score hai

$$s_r = p_r \cdot \frac{D_r}{9 \cdot m_r}$$

Jis candidate ka mask khaali hai, uska score 0 hai aur wo yahin bahar ho jaata hai.

**Kram.** Baaki sabko score se sort karo, sabse zyada pehle; score barabar ho to chhota candidate number pehle. Ab se $i$ aur $j$ isi kram ki jagahein hain. "$j$ se pehle" ka matlab hamesha hai: pehle ki jagah **aur wahi class**. Alag classes kabhi nahi milti.

**Overlap.** $o_{ij}$ un pixels ki ginti hai jo dono masks mein hain, bata un pixels ki ginti jo kam se kam ek mask mein hain.

**Sabse bada overlap.** $c_j$ un saare $i$ par sabse bada $o_{ij}$ hai jo $j$ se pehle hain. Aisa koi na ho to $c_j = 0$.

**Decay.** Kernel $f$ overlap ko factor mein badalta hai. `linear` ke liye $f(o) = 1 - o$ hai aur `gauss` ke liye $f(o) = \exp(-o^2 / \sigma)$. $j$ ka decay un saare $i$ par sabse chhota vote hai jo $j$ se pehle hain:

$$d_j = \min_i \frac{f(o_{ij})}{f(c_i)}$$

Neeche wala hissa pehle aane wale mask ka hai: jis mask par khud shak hai, uska vote kamzor hai. Jis mask $i$ ka $c_i = 1$ hai wo kisi pehle mask ki exact copy hai aur uska koi vote nahi, dono kernels mein. Koi vote na de to $d_j = 1$. Saare decays upar ke overlaps hi lete hain; koi decay na kram badalta hai, na koi overlap, na doosra decay.

### Kya report hota hai

Naya score $s_j \cdot d_j$ hai. Jin candidates ka naya score `floor` se kam hai unhe hatao. Baaki ko naye score se sort karo, sabse zyada pehle; naye score barabar hon to chhota candidate number pehle. Unmein se pehle `keep` report karo.

**Teen functions likho:**

- `mask_scores(digits, p, cut)`: `digits` ki shape `(n, P)` hai aur `p` ki shape `(n,)`. Masks ko shape `(n, P)` ke Boolean array mein aur scores ko shape `(n,)` mein return karo, khaali mask ke liye 0.
- `overlap_table(masks)`: `masks` ki shape `(m, P)` hai aur koi row khaali nahi. Saari jodiyon ke overlaps return karo, shape `(m, m)`.
- `decay(o, classes, kernel, sigma)`: masks pehle se upar wale kram mein hain. `o` ki shape `(m, m)` hai, `classes` ki shape `(m,)`, aur `m` 0 bhi ho sakta hai. Arrays $c$ aur $d$ return karo, dono ki shape `(m,)`.

Inputs ko mat badalna. Functions ke aas paas ka program cases padhta hai, sort karta hai, aur report print karta hai.
