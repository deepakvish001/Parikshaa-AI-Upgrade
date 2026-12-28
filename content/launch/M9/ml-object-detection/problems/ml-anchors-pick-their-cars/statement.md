A car detector has many ready-made boxes, the **anchors**. Before training, each anchor must be told what to learn: one of the true cars, or "there is nothing here". The only thing we look at is how much each anchor overlaps each car.

`iou` is an `(A, G)` array: row `i` is anchor `i`, column `j` is car `j`, and the value is their overlap from 0 to 1.

**Step 1, every anchor looks for a car.** Take the largest value in the anchor's row. If several cars share it, take the car with the smallest index. Then

- if the value is at least `high`, the anchor gets that car's index
- if the value is below `low`, the anchor gets `-1`: background
- otherwise it gets `-2`: too unsure, training leaves it out

**Step 2, every car looks for an anchor.** A small car may have no anchor above `high`. So each car takes the anchor with the largest value in its column, and if several anchors share it, the one with the smallest index. That anchor now gets this car, whatever step 1 gave it. Two exceptions:

- a car whose largest value is 0 takes nothing
- if several cars take the same anchor, it goes to the car with the largest overlap with it, and among equal ones to the car with the smallest index. The other cars do not look for a second anchor.

**Write `match_anchors(iou, low, high)`.** Return two integer arrays: the result of each anchor, `A` numbers, and how many anchors each car has in the end, `G` numbers. If there are no cars (`G = 0`), every anchor is background and the second array is empty. Do not change `iou`.

The program around your function reads the cases and prints the results.
