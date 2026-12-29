From an IoU table, decide what each anchor should learn before detector training.

`iou` is `(A, G)`: row `i` is anchor `i`, column `j` is car `j`, values 0 to 1.

**Step 1, each anchor picks a car:** the largest value in its row (tie: smallest car index). Then:

- value at least `high`: the anchor gets that car's index;
- value below `low`: `-1` (background);
- otherwise `-2` (unsure, left out of training).

**Step 2, each car picks an anchor:** the largest value in its column (tie: smallest anchor index). That anchor now gets this car, whatever step 1 gave. Exceptions:

- a car whose largest value is 0 takes nothing;
- if several cars take the same anchor, it goes to the car with the largest overlap with it (tie: smallest car index). The other cars do not look for another anchor.

**Write `match_anchors(iou, low, high)`.** Return two integer arrays: each anchor's result (`A` numbers) and how many anchors each car has in the end (`G` numbers). With no cars (`G = 0`), every anchor is background and the second array is empty. Do not change `iou`.
