Two teams each built a detector for the same traffic camera. To compare them, one number must reward finding every vehicle, finding it exactly, and being surer of the right boxes than of the wrong ones.

People marked the true vehicles. `truths` has shape `(T, 7)` with rows `photo, class, hard, x1, y1, x2, y2`; `hard` is 1 for a vehicle so hidden that nobody should lose or win by it, else 0. `found` has shape `(D, 6)` with rows `photo, class, x1, y1, x2, y2`, and `scores` has shape `(D,)`. IoU is the common area of two boxes divided by the area they cover together.

**Marking**, for one class and one IoU line. Take the found boxes of the class from all photos together, from the highest score down (tie: the smaller index). For each one look only at true vehicles of the same class in the same photo with IoU **at least** the line:

- If some of them are not hard and not yet taken, take the one with the largest IoU (tie: the smaller index). The box is **right**.
- Otherwise, if some of them are hard, the box is **skipped**: it counts nowhere. A hard vehicle is never used up.
- Otherwise the box is **wrong**.

**The curve.** Let $G$ be the number of vehicles of the class that are not hard. After each box that is not skipped, precision is right / (right + wrong) so far, and recall is right / $G$. Let $q(r)$ be the largest precision at any step of the curve whose recall is **at least** $r$, and 0 if there is no such step.

**The average precision (AP):**

- `mode` `"area"`: the area under $q$ for $r$ from 0 to 1.
- `mode` `"grid"`: the mean of $q(r)$ over the 101 values $r = 0, \frac{1}{100}, \frac{2}{100}, \dots, 1$. A recall that is exactly equal to $r$ counts, so compare in whole numbers: $100 \cdot \text{right} \ge j \cdot G$.

**Write `camera_map(truths, found, scores, classes, lines, mode)`.** Return `table` and `mean`. `table` has shape `(classes, L)`: the AP of each class at each of the `L` values of `lines`, with `-1` in the whole row of a class whose $G$ is 0. `mean` is the mean of all entries of the other rows, and 0 when there are none. Do not change the inputs.
