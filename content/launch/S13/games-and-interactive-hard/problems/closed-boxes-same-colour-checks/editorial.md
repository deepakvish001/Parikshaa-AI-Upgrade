## Problem

**Name a box of the more frequent colour with at most q "same or not" questions.**

```text
Input    Output
6 4      2
RRBRRB
```

Boxes 1 and 2 are the same. Boxes 3 and 4 differ, and so do 5 and 6, so both pairs cancel. The pile of boxes 1 and 2 is left after 3 questions, one less than allowed.

## Understand The Problem

- `ask(i, j)` says only same or not, never a colour.
- Any box of the larger colour is accepted, and `0` means a tie.
- For 7 boxes you get 4 questions, not 6.

> **Note:** In the samples simple methods also fit into the limit. With 65535 boxes you have 16 questions fewer than n.

## Coming Up With The Solution

### Example 1: seven boxes R R R R B B B

1 and 2 join, 3 and 4 join, then 1 and 3 join into a pile of 4. That took 3 questions. 5 and 6 join with the fourth question. Box 7 stays alone. The piles have sizes 4, 2 and 1, and 4 is more than 2 + 1. So the pile of 4 is the majority.

**Why this example?** It shows why we can stop without comparing the last piles.

### Brute force

Compare every box with box 1. This is right, but when the two colours are nearly equal it needs all n − 1 questions, more than q.

### Optimal

Keep piles whose boxes are known to be equal. Compare one box from each of two piles of the same size. If they are equal, the piles join. If not, they hold equally many boxes of both colours, so both can go and the majority does not change. All sizes are powers of two. When no two sizes are equal, the largest pile has more boxes than all others together, so it is the majority; no pile means a tie. A pile of s boxes costs s − 1 questions, and so does each group that left. The groups are powers of two with sum n, so there are at least as many groups as n has 1 bits. So the questions are at most n minus that number, which is exactly q.

## Writing The Solution

Read the input, call `majorityBox`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:closed-boxes-same-colour-check-run]]

The time complexity is O(n) and the extra space is O(log n).

Common mistake: joining or cancelling piles of different sizes. Then something is left over and the saving is lost.

**Compare equals with equals: each group you never join saves one question.**
