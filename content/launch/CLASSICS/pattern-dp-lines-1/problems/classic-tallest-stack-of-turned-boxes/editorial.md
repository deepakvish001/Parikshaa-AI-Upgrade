## Problem

**Stack turnable cartons, each no larger than the one below in all three sizes, as high as possible.**

```text
Input   Output
5       19
9 5 5
4 8 6
3 5 7
6 2 6
1 2 3
```

The tower 9 5 5, then 3 5 7, then 1 2 3 adds 9 + 7 + 3 = 19. No other choice is higher.

## Understand The Problem

- A carton can be turned, so its three numbers have no fixed order.
- All three sizes must be no larger than below, and equal is fine.
- The answer is a height, and can reach 3 · 10^9.

> **Note:** Turn every carton so that its sides satisfy x ≤ y ≤ z, with z as height. If two cartons fit in some turns, they also fit like this, and no height gets smaller.

## Coming Up With The Solution

### Example 1: a side branch

Take cartons (6,6,6), (2,5,9) and (3,3,3). Sorted from large to small they are (6,6,6), (3,3,3), (2,5,9). The second sits on the first, giving 9. The third has height 9, which is more than 6, so it starts alone with 9. The answer is 9.

**Why this example?** It shows that a long carton cannot go on a shorter cube, even though its smallest side fits.

### Brute force

Try every unused carton in every turn on top of the current tower. The choices multiply at every level, so 3000 cartons are hopeless.

### Optimal

After turning, sort the cartons from large to small, comparing x, then y, then z. A carton can only rest on one that comes earlier. For each carton take the best earlier tower whose top is at least as large in y and z (x is already in order), and add its own z. The answer is the largest value found.

## Writing The Solution

Read the input, call `tallestStack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-tallest-stack-of-turne-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: ordering only by height, or checking only the base and forgetting the third size.

**Fix each box's shape first, then it is a longest chain problem.**
