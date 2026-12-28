Two judges read the same `n` song lines and give each line one mood, a number from 0 to `k - 1`. They agree on many lines. But if both say "happy" almost all the time, they would agree often even without reading. We want to know how much they agree **beyond luck**.

Let $a_c$ be the number of lines the first judge gave mood $c$, and $b_c$ the number the second judge gave mood $c$.

- The seen agreement $p_o$ is the part of the lines where both gave the same mood.
- The agreement by luck $p_e$ is what we expect if each judge keeps their own habits but picks lines blindly:

$$p_e = \sum_{c=0}^{k-1} \frac{a_c}{n} \cdot \frac{b_c}{n}$$

- The agreement beyond luck is

$$\kappa = \frac{p_o - p_e}{1 - p_e}$$

It is 1 when the judges always agree, 0 when they do no better than luck, and below 0 when they do worse. If $p_e = 1$ (both judges gave one and the same mood to every line), the formula would divide by 0: then return $\kappa = 1$.

**Write `agreement(first, second, k)`.** `first` and `second` are 1-D integer arrays of length `n`. Return $p_o$, $p_e$ and $\kappa$. Some moods may never be used. Do not change the inputs.
