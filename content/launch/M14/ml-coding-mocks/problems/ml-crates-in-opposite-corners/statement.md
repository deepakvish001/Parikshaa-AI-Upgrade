Repair `overlap_table(first, second)`, which computes the overlap share (IoU) of boxes from two cameras. Overlapping boxes get the right number and side-by-side boxes get 0, but two boxes in opposite corners, far apart, get a share well above 0, sometimes above 1.

A box is `x1 y1 x2 y2`: left, top, right, bottom, with `x1 ≤ x2` and `y1 ≤ y2`.

$$\text{share}(A, B) = \frac{\text{area}(A \cap B)}{\text{area}(A) + \text{area}(B) - \text{area}(A \cap B)}$$

$A \cap B$ is the part inside both. Boxes that only touch at an edge or corner share no area. If the bottom is 0, the share is 0.

`first` is a float array `(m, 4)`, `second` `(n, 4)`. **Return an `(m, n)` array**: row `i`, column `j` is the share of `first[i]` and `second[j]`. Do not change the inputs.
