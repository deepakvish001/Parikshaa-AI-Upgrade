## Problem

**Pick equally many numbers from two lists, in order, so that the sum of products is as large as possible.**

```text
Input    Output
3 3      26
3 -1 4
2 5 -3
```

The pairs 3 with 2 and 4 with 5 give 26. The score -1 and the rating -3 are left out, because keeping the order, no other choice beats 26.

## Understand The Problem

- `a[i]` is the form score of a batter and `b[j]` is the rating of an over.
- You may skip entries, but the order stays.
- At least one pair is needed, so the answer can be below zero.

> **Note:** An empty choice with total 0 is not allowed.

## Coming Up With The Solution

### Example 1: a bad first pair

Take a = -4, 3 and b = 5, 2. The first cell is -20. Pairing 3 with 2 gives 6 on its own, because adding -20 would only hurt. Pairing 3 with 5 gives 15, which is the best.

**Why this example?** It shows that an earlier total below zero must be thrown away.

### Brute force

Try every group of batters and every group of overs of the same size. With 1500 entries in each list the number of groups is astronomically large.

### Optimal

Let a cell hold the best total using the first i batters and the first j overs. Either the last two form a pair, and you add the cell diagonally before them only when it is positive. Or the last batter is unused: take the cell above. Or the last over is unused: take the cell to the left. The largest of the three wins. The last cell is the answer.

## Writing The Solution

Read the input, call `bestTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-best-matched-picks-run]]

The time complexity is O(n · m) and the extra space is O(n · m), or O(m) with one row.

Common mistake: starting the table with 0, which silently allows an empty choice.

**Two lists in order usually mean a table over their prefixes.**
