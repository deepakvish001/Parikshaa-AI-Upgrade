From `n` scores in a row, pick three separate blocks of length `k` with the largest total. Shot `i` of a film has an excitement score.

A clip is exactly `k` neighbouring shots. You take **three clips**, and no shot may be in two clips. Clips may touch each other.

**Choose the three clips whose total score is the largest, and give the number of the first shot of each, from left to right.** Shots are numbered from `1`.

If several choices reach the largest total, take the one whose first number is smallest; if still tied, the smallest second number, and then the smallest third number.

Write the function `bestThreeBlocks(scores, k)` (in Python and C: `best_three_blocks`).
