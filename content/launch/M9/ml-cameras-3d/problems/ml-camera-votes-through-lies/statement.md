A drone takes two photos of a flat field. A program matches spots: it says that spot $(x, y)$ of photo 1 is spot $(u, v)$ of photo 2. Many of these matches are lies. The honest ones all follow one 3 × 3 matrix $H$, because the field is flat:

$$(a, b, c) = H\,(x, y, 1), \quad u = \frac{a}{c}, \quad v = \frac{b}{c}$$

Four matches fix $H$ up to a multiple. So small **samples** of four matches are tried, in the given order, and every match votes. The random draws were already made: `samples` holds them.

For three spots $P, Q, S$ of one photo let $D(P, Q, S) = (Q - P)_x (S - P)_y - (Q - P)_y (S - P)_x$.

**One sample after the other:**

1. **Skip** it if one of its four triples of matches (taken in the same order in both photos) has $|D|$ below `flat` in photo 1 or in photo 2, or has a $D$ whose sign differs between the photos. The drone flies above the field, so it never sees it mirrored.
2. Otherwise take the $H$ that fits its four matches exactly, with the sign that makes $c > 0$ at all four; the skip rule makes sure that there is one.
3. **Votes:** a match votes for $H$ if $c > 0$ at its spot of photo 1 **and** the distance from $(a/c,\ b/c)$ to $(u, v)$ is at most `limit`.
4. If this sample has more votes than every sample before it, it is the new **best**. An equal number changes nothing.
5. **Enough?** This is done after a skipped sample too. Let $i$ be the number of samples looked at so far, skipped ones included, and $w$ the votes of the best divided by the number of matches (0 without a best). Stop if

$$(1 - w^4)^i \le \text{miss}$$

This is the chance that $i$ samples in a row all contained a lie.

**At the end** call the ready function `fit(p, q)` on all matches that voted for the best sample. It returns the least-squares $H$ of these matches, already with the right sign. Count the votes for this new $H$ by rule 3.

**Write `elect_matrix(first, second, samples, limit, flat, miss, asks)`.** `first` and `second` have shape `(n, 2)`, `samples` has shape `(s, 4)` with row numbers from 0, and `asks` shape `(k, 2)`. Return five things: the number of the best sample, **counted from 1**; how many samples were looked at; the votes of the best sample; the votes of the new $H$; and the spots $(a/c,\ b/c)$ of `asks` under the new $H$, shape `(k, 2)`.

If every sample was skipped, there is no best: return 0, the number of samples, 0, 0, and zeros for the spots. Do not change the inputs.
