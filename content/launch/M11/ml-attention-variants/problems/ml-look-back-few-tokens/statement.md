A long text has `n` tokens, up to 20000. To save work, each token looks only at **itself and the `w - 1` tokens before it**. Near the start of the text there are fewer tokens to look at, and then it uses only those that exist.

`Q` and `K` have shape `(n, d)` and `V` has shape `(n, p)`. For token $i$ let $B_i$ be the positions $j$ with $\max(0, i - w + 1) \le j \le i$. Then

$$a_{ij} = \frac{\exp(Q_i \cdot K_j / \sqrt{d})}{\sum_{m \in B_i} \exp(Q_i \cdot K_m / \sqrt{d})}, \qquad O_i = \sum_{j \in B_i} a_{ij} V_j$$

**Write `look_back(Q, K, V, w)`.** Return `O`, an array of shape `(n, p)`. `w` may be larger than `n`. Do not change the inputs.

Two warnings. The program may use **384 MB**, and a table with a place for every pair of tokens does not fit in that. The values of $Q_i \cdot K_j / \sqrt{d}$ can be some thousands, below zero too.
