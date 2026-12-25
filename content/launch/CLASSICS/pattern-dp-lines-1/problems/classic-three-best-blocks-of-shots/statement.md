Meera is cutting a trailer. The film has `n` shots in a row, and shot `i` has an excitement score.

She takes **three clips**. A clip is exactly `k` neighbouring shots, and no shot may be in two clips. Clips may touch each other.

**Choose the three clips whose total score is the largest, and give the number of the first shot of each, from left to right.** Shots are numbered from `1`. If several choices reach the largest total, take the one whose first number is smallest; if still tied, the smallest second number, and then the smallest third number.

Write the function `bestThreeBlocks(scores, k)` (in Python and C: `best_three_blocks`).
