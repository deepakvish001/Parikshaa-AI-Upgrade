A grade model may remember students it was trained on. Measure accuracy on all checked sheets and on new students only.

**Write `honest_check(built_ids, sheet_ids, truth, guess)`.** `built_ids`: student number of every old (training) sheet; repeats possible. The other three are 1-D arrays of length `n`: for each checked sheet, the student number, the true grade and the guessed grade (whole numbers).

**Return three numbers:**

1. the share of checked **sheets** whose student is in `built_ids`;
2. the share of right guesses over all checked sheets;
3. the share of right guesses over checked sheets whose student is **not** in `built_ids`, or `-1` if there is none.

A student can have several checked sheets; every sheet counts once. Do not change the inputs.
