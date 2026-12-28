A cab app has several versions of its chat helper. Pairs of them meet in duels, but not every pair met equally often, and some versions met only weak rivals. Each version has one hidden **strength**, a real number, and version $i$ beats version $j$ with the chance

$$P(i \text{ beats } j) = \frac{1}{1 + \exp(-(s_i - s_j))}$$

`wins[i, j]` tells how often $i$ beat $j$; a tie was counted as 0.5 for both. The diagonal is 0.

A version that never lost would get an endless strength. So there is also a **house helper** whose strength is fixed at 0. We pretend that every version has won `a` duels against the house and lost `a` duels against it, on top of its real duels.

The fitted strengths make the whole record, pretended duels included, as likely as possible:

$$L(s) = \sum_{i \ne j} \text{wins}_{ij} \cdot \log P(i \text{ beats } j) + a \sum_i \left( \log P(i \text{ beats house}) + \log P(\text{house beats } i) \right)$$

There is exactly one best $s$. How sure is it? Let $H$ be the matrix of second derivatives of $-L$ at the best $s$, one row and one column for each version (the house has none, as its strength is fixed). The **doubt** of version $i$ is

$$d_i = \sqrt{(H^{-1})_{ii}}$$

**Write `hidden_strength(wins, a)`.** `wins` is a float array of shape `(k, k)`. Return the array of strengths and the array of doubts. The logs are natural. Do not change the inputs.
