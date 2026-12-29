Compute a contrastive image-caption loss, then classify photos with text prompts only.

Compare by cosine (make vectors unit length, take the dot product).

**Part 1, the loss.** Photo `i` and caption `i` belong together. With unit $p_i$, $c_j$:

$$S_{ij} = \alpha \cdot (p_i \cdot c_j), \qquad \alpha = \min(e^{s}, \text{cap})$$

Photo `i` and caption `j` are a **right pair** when `field[i] == field[j]`; $R_i$ are `i`'s right partners (includes `i`).

$$L_{\text{photo}} = -\frac{1}{N} \sum_{i} \frac{1}{|R_i|} \sum_{j \in R_i} \log \frac{e^{S_{ij}}}{\sum_{m} e^{S_{im}}}$$

$L_{\text{caption}}$ is the same with sides swapped (down the columns). The loss is the mean of the two; natural log.

**Part 2, the names.** `prompts` `(K, M, D)`: `K` crops, `M` sentences each. A crop's vector: make each vector unit, average, make unit again. A photo gets the crop with the largest cosine (within `0.000000001` of it, the smallest crop number). Its share is the softmax over the `K` cosines times $\alpha$.

**Write `match_and_name(photos, captions, field, s, cap, prompts)`.** `photos`, `captions` `(N, D)`, `field` `(N,)`. Return the loss, `N` crop numbers (from 0) and their `N` shares. $\alpha$ can be 10000, so take care with $e^{S}$. Do not change the inputs.
