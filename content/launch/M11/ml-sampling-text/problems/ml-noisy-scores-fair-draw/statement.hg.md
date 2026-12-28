Ek word game ke har round mein `k` **alag** words chahiye, kismat se chune hue, par achhe words zyada baar. Host ke paas ek tarkeeb hai: har score ko random maatra se hilao, phir bas sabse upar wale le lo. Agar hilana sahi tarah ka ho, to round ka pehla word utni hi baar aata hai jitna uska softmax chance kehta hai.

Jis word ka score $s_i$ hai aur random number $u_i$ hai, jahan $0 \le u_i < 1$, uska hila hua score ye hai:

$$v_i = s_i - \ln(-\ln u_i)$$

Yahan $\ln$ natural logarithm hai. $u_i = 0$ ho to hila hua score $-\infty$ hai: wo word $u_i > 0$ wale saare words ke baad aata hai.

Ek round sabse bade $v_i$ wale `k` words leta hai, sabse bada pehle. Barabar hile hue scores mein chhoti id pehle aati hai; $-\infty$ wale words mein bhi yahi rule hai.

Draw theek hai ya nahi, ye dekhne ke liye har word ka **rounds ka hissa** jisme wo pehla aaya, uske softmax chance $\exp(s_i) / \sum_j \exp(s_j)$ se compare karo. **Gap** saare words mein sabse bada absolute farq hai.

**`noisy_draws(scores, u, k)` likho.** `scores` ka shape `(n,)` hai, `u` ka shape `(d, n)`, har round ki ek row. `(d, k)` shape ka integer array return karo jisme chuni hui ids hon (ids 0 se shuru), aur gap. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
