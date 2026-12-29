Weighted table se replacement ke saath `m` rows draw karo. Kitni rows kabhi bhi dikhengi aur kitni theek ek baar, unka expected number nikaalo.

**`rows_seen(c, w, m)` likho.** `c` aur `w` length `g` ke 1-D float arrays hain jinme whole numbers; `m` Python `int`. Kind `i`, `c[i]` alag rows ke liye hai, aur **har ek** ka weight `w[i]`. Ek draw poori table ki ek row chunta hai, chance weight / total weight; draws independent.

$$D = \mathbb{E}[\text{number of rows drawn at least once}], \quad S = \mathbb{E}[\text{number of rows drawn exactly once}]$$

**`D` aur `S` return karo.** `m` 0 ho sakta hai. Koi weight 0 ho sakta hai, saare nahi. Inputs ko mat badalna.
