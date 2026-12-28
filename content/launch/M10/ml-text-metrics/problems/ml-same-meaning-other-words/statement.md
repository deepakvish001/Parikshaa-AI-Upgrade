A bus station says each announcement again in simpler words. `the coach departs shortly` and `our bus leaves soon` share no word, but passengers marked them as nearly the same. We build a score that sees this from word vectors, and then test whether it follows the passengers' marks.

There are $V$ words, numbered from 0, and word $w$ has the vector `vectors[w]` of length $d$. There are $M$ pairs of texts: an original and a simpler version, both lists of word numbers.

**Likeness.** For two words, $s(u, v)$ is the cosine of their vectors (dot product divided by both lengths). If the cosine is negative, or one of the vectors is all zeros, then $s(u, v) = 0$; this also holds for a zero vector with itself.

**Weights.** Common words should count less. Let $D_w$ be the number of **originals** that contain word $w$, each original counted once however often the word is in it. With the natural logarithm,

$$g_w = \log \frac{M + 1}{D_w + 1}$$

**Score of a pair.** Let $x$ be the original and $y$ the simpler version. Every word looks for its best partner on the other side; a partner may be used many times, and every copy of a word counts.

$$R = \frac{\sum_{u \in x} g_u \cdot \max_{v \in y} s(u, v)}{\sum_{u \in x} g_u}, \quad P = \frac{\sum_{v \in y} g_v \cdot \max_{u \in x} s(u, v)}{\sum_{v \in y} g_v}, \quad F = \frac{2 P R}{P + R}$$

If the weights below a line add up to 0, use weight 1 for every word in **that fraction**, above and below the line, so it becomes a plain mean. If $y$ is empty or $P + R = 0$, then $F = 0$.

**Check with people.** `human[i]` is the passengers' mark for pair $i$. Return the Pearson correlation of the $F$ values and the marks:

$$\rho = \frac{\sum_i (F_i - \bar{F})(h_i - \bar{h})}{\sqrt{\sum_i (F_i - \bar{F})^2} \cdot \sqrt{\sum_i (h_i - \bar{h})^2}}$$

where a bar is the mean over the pairs. If the largest and the smallest $F$ differ by less than $10^{-9}$, or all marks are equal, then $\rho = 0$.

**Write `meaning_scores(vectors, originals, simples, human)`.** `vectors` is an array of shape `(V, d)`, `originals` and `simples` are lists of $M$ integer arrays, and `human` is an array of shape `(M,)`. Return the array of the $M$ values $F$, and $\rho$. Do not change the inputs.
