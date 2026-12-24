## Problem

**Find the cheapest path from the top stall to any stall of the bottom step.**

```text
Input     Output
4         15
5
3 4
9 8 1
6 2 7 5
```

The stalls with prices 5, 4, 1 and 5 are connected and add to 15. No other path is cheaper.

## Understand The Problem

- Stall `j` leads only to stalls `j` and `j + 1` of the next step.
- Every visited stall is paid, the top one too.
- The walk may end anywhere at the bottom.

> **Note:** A cheap stall now can force expensive stalls later, so you cannot choose step by step.

## Coming Up With The Solution

### Example 1: a trap for the quick choice

Take steps `1`, `2 3` and `100 100 1`. From the bottom, the middle step becomes 2 + 100 = 102 and 3 + 1 = 4. The top is 1 + 4 = 5. Choosing the 2 first would have cost 103.

**Why this example?** It shows that the cheaper neighbour can be the wrong one.

### Brute force

Try both stalls at every step. There are about 2 to the power 399 paths, far too many.

### Optimal

Let `best[j]` be the cheapest total from stall `j` down. On the bottom step it is the price itself. For each step above, `best[j] = price + min(best[j], best[j + 1])`. Going left to right, both old values are still there when you need them, so one array is enough.

## Writing The Solution

Read the input, call `cheapestDescent`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lamp-triangle-smallest-offerin-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: taking the cheaper next stall each time.

**Solve a triangle from the bottom, and the answer waits at the top.**
