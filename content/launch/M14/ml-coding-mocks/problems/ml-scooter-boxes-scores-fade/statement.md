Instead of deleting overlapping detection boxes, lower their scores (soft-NMS).

**Write `fade_and_pick(boxes, scores, mode, value, floor, keep)`.** `boxes` `(n, 4)`, rows `x1, y1, x2, y2`, numbered from 0, with one score each.

$$o(A, B) = \frac{\text{area}(A \cap B)}{\text{area}(A \cup B)}$$

Repeat:

1. Among boxes not yet picked, take the highest score **at this moment**.
2. If it is below `floor`, stop. Else pick the box and note this score.
3. Lower the score $s$ of every unpicked box by its overlap $o$ with the picked one:
   - `mode` `"cut"`: if $o > \text{value}$, it becomes $s \cdot (1 - o)$; else unchanged.
   - `mode` `"smooth"`: every box gets

$$s \cdot \exp\left(-\frac{o^2}{\text{value}}\right)$$

Stop also when `keep` boxes are picked.

Scores differing by at most `1e-9` are equal, also against `floor`. In step 1, among all scores equal to the highest, take the smallest row number.

**Return the picked row numbers (from 0) in picking order, and their noted scores.** Do not change the inputs.
