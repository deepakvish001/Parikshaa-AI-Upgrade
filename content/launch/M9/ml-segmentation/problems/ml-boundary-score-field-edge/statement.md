Score only the edges of a predicted mask against the true mask, within a tolerance.

**Edge pixels.** A 1-pixel is an edge pixel if at least one of its four side neighbours is 0. Outside the picture counts as 0, so 1-pixels in the first or last row or column are always edge pixels.

**Distance** is Euclidean between pixel centres: $\sqrt{(r_1 - r_2)^2 + (c_1 - c_2)^2}$.

With $T$ the true edge pixels, $G$ the guessed ones and tolerance $d$, a pixel is *near* a set if some pixel of the set is at distance **at most** $d$ (nothing is used up).

$$P = \frac{\text{pixels of } G \text{ near } T}{|G|} \qquad R = \frac{\text{pixels of } T \text{ near } G}{|T|} \qquad F = \frac{2 \cdot P \cdot R}{P + R}$$

- If $P$ and $R$ are both 0, $F$ is 0.
- If neither mask has an edge pixel, all three are 1.
- If only one mask has none, all three are 0.

**Write `edge_scores(truth, guess, ds)`.** Masks are 0/1 integer arrays `(H, W)`, `ds` 1-D floats, `Q` tolerances in any order. Return `(Q, 3)`: row `i` holds $P$, $R$, $F$ for `ds[i]`. Do not change the inputs.

Masks can have 250000 pixels, over half of the 1-pixels being edge pixels, so comparing all pairs is too slow.
