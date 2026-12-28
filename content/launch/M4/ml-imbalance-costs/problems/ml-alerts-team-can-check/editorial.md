## Problem

**Let the team check the highest scores of each day, up to the budget, and say how much of the fraud that catches.**

```text
Input                                       Output
1                                           0.500000 0.666667 0.571429
6 2
1 1 2 1 2 2
0.9000 0.3000 0.8000 0.6000 0.4000 0.7000
1 0 0 0 1 1
500 200 300 100 900 700
```

Four transfers are checked, two on each day, and rows 0 and 5 are fraud. The missed fraud, row 4, holds 900 of the 2100 rupees.

## Understand The Problem

- The budget counts for each day on its own.
- A short day adds fewer checks to the bottom of the precision.
- `saved` weighs each fraud by its amount, recall does not.

> **Note:** A bank cares about these numbers more than about accuracy, because the staff's time is the real limit. A model that ranks well at the top is worth more than one that is right about easy, low scores.

## Coming Up With The Solution

### Example 1: a busy day and a quiet one

The budget is 2. Monday has scores 0.9 (fraud), 0.8 (honest), 0.7 (fraud) and Tuesday only 0.2 (fraud). Three transfers are checked, two of them fraud: precision 2 / 3 and recall 2 / 3.

**Why this example?** The quiet day uses one check of two, so dividing by 4 would give 0.5, which is wrong.

### Brute force

For each transfer count the ones before it on its day. With 30,000 rows that is 900 million comparisons.

### Optimal

`np.lexsort` with the day as the main key and the negative score as the second one puts each day in a block, best first, and leaves equal scores in index order. Mark the first row of each block; a running maximum of those places tells every row where its block starts. Place minus start is the rank, and ranks below `budget` are checked.

## Writing The Solution

Read the input, call `checked_by_team`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Turning a rising sort around to get a falling one. That also turns the equal scores around, and the wrong row is checked.

**Sort into blocks, take a rank in each block, and cut every block at once.**
