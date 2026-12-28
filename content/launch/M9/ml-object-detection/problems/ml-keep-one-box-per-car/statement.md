A camera over a parking lot draws many boxes around the same scooter. We want one strong box per vehicle, and no harm to a vehicle that is only standing close by.

The overlap of two boxes is $\text{IoU} = \frac{\text{common area}}{\text{area}_1 + \text{area}_2 - \text{common area}}$. It is 0 when the bottom of this fraction is 0.

Each class is handled **on its own**; boxes of different classes never touch each other's scores. Inside a class, repeat until no box is waiting:

1. Pick the waiting box with the **highest current score** (tie: the smallest index). It is settled with that score and stops waiting.
2. Let $o$ be the IoU of the picked box with a box that is still waiting.
   - `mode` is `"hard"`: the waiting box is **dropped** when $o$ is **greater than** `iou_line`.
   - `mode` is `"soft"`: its score is multiplied by $\exp(-o^2 / \text{sigma})$. No box is dropped here.

At the very end a settled box whose score is **below** `cut` is dropped too.

**Write `thin_boxes(boxes, scores, labels, mode, iou_line, sigma, cut)`.** `boxes` has shape `(n, 4)` with rows `x1, y1, x2, y2`; `scores` and `labels` have shape `(n,)`. Return an array of shape `(n,)` in the **input order**: the final score of each box that stays, and `0` for each dropped box. Do not change the inputs.

The tests avoid near ties: two scores that were changed by different overlaps never lie within `1e-9` of each other when one of them is picked.
