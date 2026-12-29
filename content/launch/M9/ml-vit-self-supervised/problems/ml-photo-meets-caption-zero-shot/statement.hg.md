Contrastive image-caption loss nikaalo, phir sirf text prompts se photos classify karo.

Cosine se compare karo (vectors ko unit length karo, dot product lo).

**Part 1, loss.** Photo `i` aur caption `i` jodi hain. Unit $p_i$, $c_j$ ke saath:

$$S_{ij} = \alpha \cdot (p_i \cdot c_j), \qquad \alpha = \min(e^{s}, \text{cap})$$

Photo `i` aur caption `j` **right pair** hain jab `field[i] == field[j]`; $R_i$ `i` ke right partners hain (`i` samet).

$$L_{\text{photo}} = -\frac{1}{N} \sum_{i} \frac{1}{|R_i|} \sum_{j \in R_i} \log \frac{e^{S_{ij}}}{\sum_{m} e^{S_{im}}}$$

$L_{\text{caption}}$ wahi hai sides badal kar (columns mein). Loss dono ka mean; natural log.

**Part 2, the names.** `prompts` `(K, M, D)`: `K` crops, har ek ke `M` sentences. Crop ka vector: har vector unit, average, phir unit. Photo ko sabse bade cosine wali crop milti hai (usse `0.000000001` ke andar ho to sabse chhota crop number). Uska share `K` cosines guna $\alpha$ par softmax hai.

**`match_and_name(photos, captions, field, s, cap, prompts)` likho.** `photos`, `captions` `(N, D)`, `field` `(N,)`. Loss, `N` crop numbers (0 se) aur unke `N` shares return karo. $\alpha$ 10000 ho sakta hai, to $e^{S}$ dhyan se. Inputs ko mat badalna.
