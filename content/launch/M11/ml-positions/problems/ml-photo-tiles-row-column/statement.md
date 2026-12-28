A photo model cuts each photo into square **tiles**. A photo with `R` rows and `C` columns of tiles becomes `1 + R · C` tokens: first one **class token**, which speaks for the whole photo and has no place in it, then the tiles row by row, left to right. Rows and columns count from 0.

An album has photos of different shapes. To save work, all their tokens are put one after another into a single row of `T` tokens.

Positions are marked by turning pairs of channels. A pair $(a, b)$ is turned by an angle $\theta$ like this:

$$(a, b) \rightarrow (a\cos\theta - b\sin\theta,\ a\sin\theta + b\cos\theta)$$

`d` is a multiple of 4. The **first** `d/2` channels turn with the tile's **row**, the **last** `d/2` with its **column**. Inside each half, neighbours form the pairs $j = 0, \ldots, d/4 - 1$: channels $2j$ and $2j+1$ of that half. Pair $j$ turns by

$$\theta = \text{place} \cdot \text{base}^{-4j/d}$$

where place is the row in the first half and the column in the last half. The class token is **not turned** at all.

Queries and keys are turned, values are not. The score of a query with a key is their dot product divided by $\sqrt{d}$. A token looks at **all tokens of its own photo**, itself and the class token too, and at none of another photo. Softmax over these gives the weights, and the output is the weighted sum of the values.

**Write `album_attention(q, k, v, grids, base)`.** `q` and `k` are float64 arrays of shape `(H, T, d)` for `H` heads, `v` has shape `(H, T, m)`, and `grids` is an integer array of shape `(P, 2)` with `R` and `C` of each photo in order. Return the outputs, shape `(H, T, m)`. Do not change the inputs.

The program around your function reads the cases and prints the outputs.
