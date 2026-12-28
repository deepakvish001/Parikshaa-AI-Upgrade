A colony's book club keeps one table. Each row is a reader, each column is a book, and a cell holds the stars from 1 to 5. A `0` means **not read yet**; it is not a bad rating.

The club wants to know which two readers have the most similar taste, and sometimes which two books are liked by the same people.

Take two readers $a$ and $b$, and let $C$ be the books **both** have rated. Their similarity is

$$s(a, b) = \frac{\sum_{j \in C} r_{aj} \, r_{bj}}{\sqrt{\sum_{j \in C} r_{aj}^2} \cdot \sqrt{\sum_{j \in C} r_{bj}^2}}$$

Here $r_{aj}$ is the stars reader $a$ gave to book $j$. If $C$ is empty, the similarity is 0. For two books the same rule holds with rows and columns exchanged: $C$ is then the readers who rated both.

**Write `closest_pair(ratings, axis)`.** `ratings` is a 2-D integer array. With `axis = 0` compare the rows (readers), with `axis = 1` compare the columns (books). Return three things: the square table `S` of all similarities, and the two indexes `i < j` of the most similar pair. The diagonal of `S` follows the same rule: 1 for a reader with some rating, 0 for one with none.

Similarities that differ by less than `0.000000001` count as equal. Among equal pairs choose the smallest `i`, then the smallest `j`. Do not change `ratings`.
