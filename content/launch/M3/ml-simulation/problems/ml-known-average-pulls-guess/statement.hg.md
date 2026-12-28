Meena ek board game bana rahi hai. Ek program use `n` baar khelta hai aur har run ka final score likhta hai. Use **sachcha average score** chahiye, par thode se runs ka seedha average hilta rehta hai.

Har run `k` **side numbers** bhi deta hai, jaise dice ka total ya nikle hue laal cards. Inke sachche average game ke rules se pata hain. Agar in runs mein dice zyada aaye, to score bhi shayad zyada aaye hain, aur uska kuch hissa wapas liya ja sakta hai.

Maano $y_i$ run $i$ ka score hai, $x_{ij}$ uska side number $j$ hai, aur $m_j$ side number $j$ ka sachcha average hai. Kisi bhi weights $b_1, \dots, b_k$ ke liye run $i$ ka sudhara hua score ye hai:

$$z_i = y_i - \sum_{j=1}^{k} b_j \, (x_{ij} - m_j)$$

Aise weights chuno ki sudhare hue scores ka **apne hi mean** ke aas paas phailaav, $\sum_i (z_i - \bar z)^2$, sabse kam ho. Agar kai tarah ke weights wahi sabse kam phailaav dein, to wo lo jiska $\sum_j b_j^2$ sabse kam hai. Isliye jo side number har run mein barabar hai uska weight 0 hai, aur jo side number do baar likha hai uska weight barabar bant jaata hai.

**`pull_guess(y, x, m)` likho.** `y` ka shape `(n,)`, `x` ka shape `(n, k)` aur `m` ka shape `(k,)` hai; sab float hain. Teen cheezein return karo:

1. sudhare hue scores ka mean $\bar z$;
2. phailaav ka bacha hua hissa, $\sum_i (z_i - \bar z)^2 \,/\, \sum_i (y_i - \bar y)^2$, ya `1.0` agar saare scores barabar hon;
3. `k` weights ka array.

Data mein columns ya to ek doosre se exactly bandhe hain ya saaf taur par nahi. Rounding phir bhi thodi dhool chhodti hai, isliye jo phailaav sabse bade ke $10^{-10}$ se kam ho use zero maano.
