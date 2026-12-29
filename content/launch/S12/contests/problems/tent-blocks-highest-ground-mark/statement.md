**For each question `l r k`, print the largest mark that some plan reaches, or `-1` if `k` tents do not fit in spots `l..r` at all.**

- A river bank has `n` spots in a row. Spot `i` is `height[i]` above the water.
- Every tent takes exactly `w` neighbouring spots, and two tents cannot share a spot. `w` is the same for all questions.
- A question means: pitch `k` tents using only spots `l` to `r`.
- The **mark** of a plan is the lowest height among all spots used by its tents.
- The questions do not change the bank.

Write the function `highestMarks(height, w, queries)` (in Python and C: `highest_marks`) that returns the answers in order.
