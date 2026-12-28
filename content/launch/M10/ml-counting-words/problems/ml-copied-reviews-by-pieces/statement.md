Some shops paste the same review again and again with a word or two changed. To catch them, each review is cut into **pieces**: every run of `k` neighbouring characters, spaces included. A review shorter than `k` has one piece, the whole review. A piece that comes twice in a review counts **once**.

The true likeness of two reviews with piece sets $S$ and $T$ is

$$J = \frac{|S \cap T|}{|S \cup T|}$$

Comparing full sets is slow, so every review also gets a short **signature** of `m` numbers. The ready function `piece_number(piece, p)` turns a piece into a whole number $x$ from 0 to $p - 1$. Entry $i$ of the signature is the smallest value over all pieces of the review:

$$\text{sig}_i = \min_{x} \; \big( (a_i \cdot x + b_i) \bmod p \big)$$

The quick estimate of the likeness is the share of the `m` entries that are equal in both signatures.

**Write `copied_pairs(texts, k, a, b, p, need)`.** `texts` is a list of strings; `a` and `b` are integer arrays of shape `(m,)`. Return a list of tuples `(i, j, estimate, J)` for all pairs `i < j` whose signatures agree in **at least `need`** entries, ordered by `i`, then `j`. Reviews are numbered from 0. `J` is worked out from the pieces themselves, not from their numbers.
