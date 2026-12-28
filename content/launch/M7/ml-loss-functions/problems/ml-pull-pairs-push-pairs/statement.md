A pottery class photographs its pots, and a model turns each photo into a vector. Photos of the **same** pot should lie close together, photos of different pots at least `gap` apart. The model learns from pairs of photos.

For a pair with vectors $a$ and $b$ let $d = \|a - b\|$ be the straight-line distance. The pair costs

- $d^2$ when the photos show the same pot;
- $\max(0, \text{gap} - d)^2$ when they show different pots.

The loss is the mean over all pairs. `pair_loss(vecs, i, j, same, gap)` must return the loss and an array of the shape of `vecs` with the slope of the loss for every number in it. `vecs` has the shape `(n, dim)`; pair number `q` joins the rows `i[q]` and `j[q]`, and `same[q]` is 1 or 0. One photo can be in many pairs, or in none (slope 0). Two different pots at exactly the same point ($d = 0$) have no direction to part in: their pair counts in the loss and gives the slope 0.

**The function in the editor is broken.** Its loss is always right, but the notes from training say:

1. Now and then the vectors of a photo turn into `nan` after one step.
2. Photos of different pots that were already far apart come closer again, step by step.
3. A photo that is in many pairs moves as if it were in only one or two of them.

**Find what is wrong and repair `pair_loss`.** Do not change the inputs.
