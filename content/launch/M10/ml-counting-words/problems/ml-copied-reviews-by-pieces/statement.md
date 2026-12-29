Find near-copied reviews using character **pieces** and MinHash signatures.

A review is cut into every run of `k` neighbouring characters, spaces included (shorter than `k`: one piece, the whole review). Repeated pieces count **once**. The true likeness of piece sets $S$, $T$ is

$$J = \frac{|S \cap T|}{|S \cup T|}$$

Each review also gets a **signature** of `m` numbers. The ready `piece_number(piece, p)` gives a number $x$ from 0 to $p - 1$:

$$\text{sig}_i = \min_{x} \; \big( (a_i \cdot x + b_i) \bmod p \big)$$

The estimate of likeness is the share of the `m` entries equal in both signatures.

**Write `copied_pairs(texts, k, a, b, p, need)`.** `texts` is a list of strings; `a`, `b` are integer arrays `(m,)`. Return tuples `(i, j, estimate, J)` for all pairs `i < j` whose signatures agree in **at least `need`** entries, ordered by `i`, then `j`, numbered from 0. `J` is computed from the pieces themselves, not from their numbers.
