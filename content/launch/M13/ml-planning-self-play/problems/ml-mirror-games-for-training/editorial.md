## Problem

**Build the 8 training rows of every record and find the lowest mean loss for a net that must answer equal boards alike.**

```text
Input           Output
1               4 0.250000 1.039721
2 2
1 1 1 0 0 0
0 2 2 0 0
-1 0 -1 0 0 0
0 0 0 4 0
```

Both records show one own stone in a corner. One game was won, one was a draw, so the best value is 0.5 and each row loses 0.25.

## Understand The Problem

- Board, value and policy must all be told from the side of the mover.
- The move turns with its cell; pass has no cell and stays.
- Each row counts once, whether its search had 4 visits or 1000.

> **Note:** If a real training stands just above this floor, more steps will not help. Only other data or better searches will.

## Coming Up With The Solution

### Example 1: a stone in the centre

Board 3 by 3, own stone in the centre, and the search tried only the top middle cell. All 8 rows show the same board, but the favourite cell is top, left, bottom or right, twice each. The best answer is 1/4 for each, and log 4 = 1.386294 remains, with a single record.

**Why this example?** It shows that a board can disagree with itself.

### Brute force

For each of 32,000 rows look through all rows for the same board: a billion comparisons.

### Optimal

For one board the sum of $(z - v)^2$ is smallest at the mean of $z$. The policy part is smallest when $p$ is the mean of the $\pi$, and then it is the entropy of that mean. So turn an index table 8 ways, use it for stones and moves alike, group equal boards and weigh each group by its rows.

## Writing The Solution

Read the input, call `lowest_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(M n^2 log M) and the extra space is O(M n^2).

Common mistake: Turning the moves against the board. With `np.rot90` on an index table both follow the same order.

**The floor of a loss is where the data disagrees with itself.**
