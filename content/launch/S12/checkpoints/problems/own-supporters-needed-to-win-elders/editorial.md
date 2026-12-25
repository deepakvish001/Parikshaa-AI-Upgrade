## Problem

**For each range of elders and target, find the fewest own supporters with which the candidate reaches the target.**

```text
Input        Output
5 3          2
5 2 9 1 20   15
1 4 15       3
5 5 15
1 5 30
```

With `x = 2` the values 1, 2, 5 and 9 of elders 1 to 4 join one after another and give 19. With `x = 1` the total stops at 4, below the elder with 5.

## Understand The Problem

- Any order is allowed, so visiting from the fewest followers up is always best.
- The target may be smaller than the next elder's followers.
- Raising `x` by one raises every later total by one.

> **Note:** Because of the last point, a shortfall is simply added to `x` and nothing has to be redone.

## Coming Up With The Solution

### Example 1: a gap below the target

Take elders 2, 3, 20 and target 12. At 0 the elder with 2 needs `x = 2`, then 4 covers the 3 and gives 7. The elder with 20 is above the target, so add 5 more. The answer is 7.

**Why this example?** It shows that the raise is capped by the target.

### Brute force

Sort the range for each question and walk up it. That is correct but needs hundreds of millions of steps.

### Optimal

Split the values into 30 groups by their number of bits. Take the groups from small to large. If the total is below the smallest value of the group inside the range, raise it (and `x`) to that value or to the target. After that smallest elder joins, the total is at least twice the group's lower bound, which is more than every value in the group, so all join. Only the range minimum and range sum per group are needed: keep prefix counts, prefix sums and a sparse table.

## Writing The Solution

Read the input, call `fewestOwn`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:own-supporters-needed-to-win-e-run]]

The time complexity is O(30 (n + q) + n log n) and the extra space is O(30 n).

Common mistake: raising `x` to the next elder's followers even when the target itself is smaller.

**When joining one value at least doubles the total, whole bit groups can be taken in one step.**
