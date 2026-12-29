Find the 3 × 3 matrix $H$ between two photos of a flat field from matches, many of which are wrong.

A match says spot $(x, y)$ of photo 1 is spot $(u, v)$ of photo 2. Honest matches follow

$$(a, b, c) = H\,(x, y, 1), \quad u = \frac{a}{c}, \quad v = \frac{b}{c}$$

Four matches fix $H$ up to a multiple. `samples` holds the already drawn samples of four, tried in order. For spots $P, Q, S$ let $D(P, Q, S) = (Q - P)_x (S - P)_y - (Q - P)_y (S - P)_x$.

**For each sample:**

1. **Skip** it if one of its four triples of matches (taken in the same order in both photos) has $|D|$ below `flat` in photo 1 or 2, or $D$ of different sign in the two photos.
2. Else take the $H$ that fits its four matches exactly, with the sign making $c > 0$ at all four.
3. **Votes:** a match votes if $c > 0$ at its photo 1 spot **and** the distance from $(a/c, b/c)$ to $(u, v)$ is at most `limit`.
4. More votes than every earlier sample makes it the new **best**; equal changes nothing.
5. **Enough?** (also after a skipped sample) With $i$ samples looked at, skipped included, and $w$ the best's votes over the number of matches (0 without a best), stop if

$$(1 - w^4)^i \le \text{miss}$$

**At the end** call the ready `fit(p, q)` on all matches that voted for the best. It returns the least-squares $H$ with the right sign. Count votes for this $H$ by rule 3.

**Write `elect_matrix(first, second, samples, limit, flat, miss, asks)`.** `first`, `second` are `(n, 2)`, `samples` `(s, 4)` row numbers from 0, `asks` `(k, 2)`. Return: the best sample's number **from 1**; samples looked at; its votes; the new $H$'s votes; and $(a/c, b/c)$ of `asks` under the new $H$, `(k, 2)`. If every sample was skipped, return 0, the number of samples, 0, 0 and zeros. Do not change the inputs.
