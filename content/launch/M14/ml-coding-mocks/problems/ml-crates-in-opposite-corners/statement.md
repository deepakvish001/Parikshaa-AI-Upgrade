Your turn to debug again. A camera in a cold store marks each mango crate with a box `x1 y1 x2 y2`: the left, top, right and bottom edge, with `x1 ≤ x2` and `y1 ≤ y2`. We have the boxes from two cameras and want to know how much each pair covers the same place:

$$\text{share}(A, B) = \frac{\text{area}(A \cap B)}{\text{area}(A) + \text{area}(B) - \text{area}(A \cap B)}$$

$A \cap B$ is the part inside both boxes. Boxes that only touch at an edge or a corner share no area. If the bottom of the fraction is 0, the share is 0.

**What we saw.** Crates that overlap get the right number. Two crates side by side get 0, as they should. But two crates in opposite corners of the photo, far from each other, get a share well above 0, and sometimes even above 1.

**Find the fault and repair `overlap_table(first, second)`.** `first` is a float array of shape `(m, 4)` and `second` one of shape `(n, 4)`. Return an array of shape `(m, n)`: row `i`, column `j` holds the share of `first[i]` and `second[j]`. Do not change the inputs.

The starter holds the whole program as we found it. You may repair it or write the function again.
