A tractor follows the edge of a field that a model drew on a satellite photo. A map can share almost every pixel with the true field and still have a bad edge, so the team scores **only the edges**, and forgives small distances.

**Edge pixels.** A 1-pixel of a mask is an edge pixel if at least one of the four pixels that share a side with it is 0. Everything outside the picture counts as 0, so a 1-pixel in the first or last row or column is always an edge pixel.

**Distance.** Between two pixels it is the straight line between their centres: $\sqrt{(r_1 - r_2)^2 + (c_1 - c_2)^2}$ for rows $r$ and columns $c$.

Let $T$ be the edge pixels of the true mask, $G$ those of the guess, and $d$ the **tolerance**. A pixel is *near* a set if at least one pixel of the set is at a distance of **at most** $d$. Several pixels may be near the same one; nothing is used up.

$$P = \frac{\text{pixels of } G \text{ near } T}{|G|} \qquad R = \frac{\text{pixels of } T \text{ near } G}{|T|} \qquad F = \frac{2 \cdot P \cdot R}{P + R}$$

Here $|G|$ and $|T|$ are the numbers of edge pixels, $P$ is the precision, $R$ the recall and $F$ the boundary score.

- If $P$ and $R$ are both 0, then $F$ is 0.
- If neither mask has an edge pixel, all three are 1.
- If only one of the masks has no edge pixel, all three are 0.

**Write `edge_scores(truth, guess, ds)`.** Both masks are integer arrays of 0 and 1 with shape `(H, W)`, and `ds` is a 1-D float array of `Q` tolerances in any order. Return an array of shape `(Q, 3)`: row `i` holds $P$, $R$, $F$ for `ds[i]`. Do not change the inputs.

The masks can have 250000 pixels and more than half of the 1-pixels can be edge pixels, so comparing every edge pixel with every other one is too slow.
