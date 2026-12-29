Remove duplicate boxes around the same vehicle, class by class.

$\text{IoU} = \frac{\text{common area}}{\text{area}_1 + \text{area}_2 - \text{common area}}$, 0 if the bottom is 0.

Each class is handled **on its own**. Within a class, repeat until no box is waiting:

1. Pick the waiting box with the **highest current score** (tie: smallest index). It is settled with that score.
2. Let $o$ be its IoU with a waiting box.
   - `mode` `"hard"`: the waiting box is **dropped** if $o$ is **greater than** `iou_line`.
   - `mode` `"soft"`: its score is multiplied by $\exp(-o^2 / \text{sigma})$; nothing is dropped here.

At the end a settled box with score **below** `cut` is dropped too.

**Write `thin_boxes(boxes, scores, labels, mode, iou_line, sigma, cut)`.** `boxes` `(n, 4)` rows `x1, y1, x2, y2`; `scores`, `labels` `(n,)`. Return `(n,)` in **input order**: the final score of each kept box, `0` for each dropped one. Do not change the inputs.

Tests avoid near ties: two scores changed by different overlaps never lie within `1e-9` of each other when one is picked.
