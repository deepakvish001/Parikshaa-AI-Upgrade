Score a detector with average precision (AP) per class at several IoU lines, and their mean.

`truths` `(T, 7)`: rows `photo, class, hard, x1, y1, x2, y2`; `hard` 1 means nobody should lose or win by it. `found` `(D, 6)`: rows `photo, class, x1, y1, x2, y2`; `scores` `(D,)`. IoU is common area over union area.

**Marking**, per class and IoU line: take the class's found boxes of all photos from highest score down (tie: smaller index). For each, look at true boxes of the same class and photo with IoU **at least** the line:

- if some are not hard and not yet taken, take the largest IoU (tie: smaller index): **right**;
- else if some are hard, the box is **skipped** (counts nowhere; a hard box is never used up);
- else **wrong**.

**Curve.** $G$ = number of non-hard true boxes of the class. After each non-skipped box, precision = right / (right + wrong), recall = right / $G$. $q(r)$ is the largest precision at any step with recall **at least** $r$, else 0.

**AP:**

- `mode` `"area"`: area under $q$ for $r$ from 0 to 1.
- `mode` `"grid"`: mean of $q(r)$ over the 101 values $r = 0, \frac{1}{100}, \frac{2}{100}, \dots, 1$; exact recall counts, so compare whole numbers: $100 \cdot \text{right} \ge j \cdot G$.

**Write `camera_map(truths, found, scores, classes, lines, mode)`.** Return `table` `(classes, L)`, the AP of each class at each of the `L` lines (a row of `-1` if the class's $G$ is 0), and `mean`, the mean of the other rows' entries (0 if none). Do not change the inputs.
