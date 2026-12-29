Gumbel-top-k trick se har round me `k` **alag** words draw karo: har score me random hilaav jodo aur sabse upar wale lo.

Score $s_i$ aur random number $u_i$ ($0 \le u_i < 1$) wale word ka hilaaya score hai

$$v_i = s_i - \ln(-\ln u_i)$$

Yahan $\ln$ natural logarithm hai. $u_i = 0$ par hilaaya score $-\infty$ hai: word $u_i > 0$ wale saare words ke baad aata hai.

Round me sabse bade $v_i$ wale `k` words, sabse bada pehle. Barabar hilaaye scores me chhoti id pehle; ye $-\infty$ wale words me bhi lagu hai.

Draw fair hai ya nahi dekhne ke liye har word ke liye wo **rounds ka hissa** jisme wo pehla aaya, uski softmax chance $\exp(s_i) / \sum_j \exp(s_j)$ se compare karo. **Gap** saare words par sabse bada absolute farak hai.

**`noisy_draws(scores, u, k)` likho.** `scores` ki shape `(n,)` hai, `u` ki `(d, n)`, har round ki ek row. `(d, k)` shape ka integer array jisme draw hui ids hon (ids 0 se), aur gap **return karo**. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
