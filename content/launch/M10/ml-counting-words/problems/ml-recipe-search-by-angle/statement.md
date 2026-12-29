Rank recipes for each question by the cosine of their TF-IDF weight rows.

`recipes[d, w]` counts word $w$ in recipe $d$. With $N$ recipes, $n_w$ holding word $w$, the **rarity** is

$$r_w = \ln \frac{N + 1}{n_w + 0.5}$$

A text with the word $c$ times gets weight $\ln(1 + c) \cdot r_w$ (natural logs). Questions get weights the same way, with the **same** $r_w$: they are not counted in $N$ or $n_w$. A word in no recipe has $n_w = 0$.

$$\cos(q, x) = \frac{\sum_w q_w x_w}{\|q\| \cdot \|x\|}$$

($\|x\|$ is the root of the sum of squares). If either row is all zeros, the match is 0.

**Write `search_book(recipes, questions, k)`.** `recipes` is $(N, V)$, `questions` $(Q, V)$, whole counts. With $m$ the smaller of `k` and $N$, return two $(Q, m)$ arrays: the recipe numbers with highest matches, best first, and the matches. Round matches to 9 decimals before comparing; if equal, the smaller recipe number first. Do not change the inputs.
