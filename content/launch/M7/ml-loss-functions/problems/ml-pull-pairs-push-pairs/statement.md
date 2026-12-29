Repair `pair_loss(vecs, i, j, same, gap)`, the contrastive loss over pairs of photo vectors. Its loss is right, its slopes are not.

- `vecs`: shape `(n, dim)`, one vector per photo.
- `i`, `j`: pair number `q` joins the rows `i[q]` and `j[q]`.
- `same`: `same[q]` is 1 (same pot) or 0 (different pots).
- `gap`: how far apart different pots should be.

With $d = \|a - b\|$ the straight-line distance, a pair costs

- $d^2$ when the photos show the same pot;
- $\max(0, \text{gap} - d)^2$ when they show different pots.

The loss is the mean over all pairs. Return the loss and an array shaped like `vecs` with the slope of the loss for every number in it. A photo can be in many pairs, or in none (slope 0). Two different pots at exactly the same point ($d = 0$) have no direction to part in: their pair counts in the loss and gives slope 0.

**The function in the editor is broken.** The training notes say:

1. Now and then the vectors of a photo turn into `nan` after one step.
2. Photos of different pots that were already far apart come closer again, step by step.
3. A photo that is in many pairs moves as if it were in only one or two of them.

**Find what is wrong and repair `pair_loss`.** Do not change the inputs.
