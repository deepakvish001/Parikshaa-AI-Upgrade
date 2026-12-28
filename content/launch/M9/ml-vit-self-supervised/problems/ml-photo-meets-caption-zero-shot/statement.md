Satellite photos come with short captions such as "wheat, just watered". One model turns a photo into `D` numbers, another turns a caption into `D` numbers. A good pair of models puts a photo close to **its own** caption. Afterwards the same models can name a crop they were never trained to name: write a few sentences for each crop and see which crop lies closest.

"Close" is the cosine: divide every vector by its length, then take the dot product.

**Part 1, the loss.** Photo `i` and caption `i` belong together, for `N` pairs. With unit vectors $p_i$ (photo) and $c_j$ (caption), the table of scores is

$$S_{ij} = \alpha \cdot (p_i \cdot c_j), \qquad \alpha = \min(e^{s}, \text{cap})$$

Two photos can show the same kind of field, and then either caption fits both. The array `field` tells this: photo `i` and caption `j` are a **right pair** when `field[i] == field[j]`. Let $R_i$ be the set of right partners of `i`; it always holds `i` itself.

$$L_{\text{photo}} = -\frac{1}{N} \sum_{i} \frac{1}{|R_i|} \sum_{j \in R_i} \log \frac{e^{S_{ij}}}{\sum_{m} e^{S_{im}}}$$

$L_{\text{caption}}$ is the same with the two sides exchanged: every caption `j` looks **down its column** at all photos. The loss is the mean of the two. The log is the natural one.

**Part 2, the names.** There are `K` crops with `M` sentences each, `prompts` has shape `(K, M, D)`. For each crop: make each of its `M` vectors unit length, take their mean, and make that mean unit length again. This is the crop's vector. A photo gets the crop with the largest cosine. If other crops are within `0.000000001` of the largest cosine, take the smallest crop number among them. Also give the share of the chosen crop: the softmax over the `K` cosines, each multiplied by the same $\alpha$.

**Write `match_and_name(photos, captions, field, s, cap, prompts)`.** `photos` and `captions` have shape `(N, D)`, `field` has shape `(N,)`. Return the loss, an integer array of `N` crop numbers (from 0) and a float array of their `N` shares. $\alpha$ can be as large as 10000, so take care with $e^{S}$. Do not change the inputs.
