A scout camp will be set up along a river bank. The bank has `n` spots in a row, and spot `i` is `height[i]` above the water.

Every tent takes exactly `w` neighbouring spots, and two tents cannot share a spot. The number `w` is the same all season.

On each day the rangers ask a question `l r k`: we want to pitch `k` tents using only spots `l` to `r`. The **mark** of a plan is the lowest height among all spots used by its tents.

**For each question, print the largest mark that some plan reaches**, or `-1` if `k` tents do not fit in the spots `l..r` at all.

Write the function `highestMarks(height, w, queries)` (in Python and C: `highest_marks`) that returns the answers in order. The questions do not change the bank.
