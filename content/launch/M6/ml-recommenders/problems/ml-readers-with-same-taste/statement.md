Compute all pairwise similarities of readers (or books) from a star table and name the most similar pair. Rows are readers and columns books. A cell holds stars from 1 to 5 and a `0` means **not read yet**.

For readers $a$, $b$, let $C$ be the books **both** rated:

$$s(a, b) = \frac{\sum_{j \in C} r_{aj} \, r_{bj}}{\sqrt{\sum_{j \in C} r_{aj}^2} \cdot \sqrt{\sum_{j \in C} r_{bj}^2}}$$

$r_{aj}$ is the stars reader $a$ gave book $j$. If $C$ is empty, the similarity is 0. For two books the same rule holds with rows and columns exchanged.

**Write `closest_pair(ratings, axis)`.** `ratings` is a 2-D integer array. `axis = 0` compares rows (readers), `axis = 1` columns (books). **Return the square table `S`** of all similarities **and the two indexes `i < j`** of the most similar pair. The diagonal of `S` follows the same rule: 1 for a reader with some rating, 0 for one with none.

Similarities differing by less than `0.000000001` are equal; then choose the smallest `i`, then smallest `j`. Do not change `ratings`.
