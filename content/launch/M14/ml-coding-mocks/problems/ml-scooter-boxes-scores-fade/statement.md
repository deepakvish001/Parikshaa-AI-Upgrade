**Interviewer:** "Our camera looks at a crowded scooter stand. The detector draws several boxes on one scooter, so we used to throw away every box that overlaps a better one. But two scooters that stand close also overlap, and then a real one was lost. Now I want something softer: an overlapping box stays, only its score goes down."

The overlap of two boxes is the area they share divided by the area they cover together:

$$o(A, B) = \frac{\text{area}(A \cap B)}{\text{area}(A \cup B)}$$

Repeat these steps:

1. Among the boxes not picked yet, take the one with the highest score **at this moment**.
2. If that score is below `floor`, stop. If not, pick the box and note its score of this moment.
3. For every box not picked yet, find its overlap $o$ with the box just picked and lower its score $s$.

There are two ways to lower a score. With `mode` equal to `"cut"`, a box with $o > \text{value}$ gets $s \cdot (1 - o)$ and the others stay as they are. With `mode` equal to `"smooth"`, every box gets

$$s \cdot \exp\left(-\frac{o^2}{\text{value}}\right)$$

Stop also when `keep` boxes are picked.

**Write `fade_and_pick(boxes, scores, mode, value, floor, keep)`.** `boxes` has shape `(n, 4)` with rows `x1, y1, x2, y2`. Return the picked row numbers, counted from 0, in the order of picking, and their noted scores.

Scores that differ by at most `1e-9` count as equal, also when compared with `floor`. In step 1, among all scores equal to the highest, take the smallest row number. Do not change the inputs.
