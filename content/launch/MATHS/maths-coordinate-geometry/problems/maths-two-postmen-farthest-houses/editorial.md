## Problem

**Find the largest Manhattan distance between two houses of different postmen.**

```text
Input    Output
4        8
0 0 1
5 1 2
2 6 1
-1 2 2
```

Only a house of postman 1 with a house of postman 2 counts. Those four pairs have distances 6, 3, 8 and 7, so the answer is 8.

## Understand The Problem

- Manhattan distance adds the east-west gap and the north-south gap.
- The two houses must have different values of `p`.
- With one postman the answer is `-1`.

> **Note:** The values `x + y` and `x − y` are the map turned by 45 degrees.

## Coming Up With The Solution

### Example 1: two houses on a small map

For (1,5) and (4,2) the sums `x + y` are 6 and 6, gap 0. The differences `x − y` are −4 and 2, gap 6. The larger gap, 6, equals 3 + 3.

**Why this example?** It shows that one of the two turned gaps gives the distance, not their sum.

### Brute force

Try all pairs. With 25000 houses that is about 312 million pairs, too slow.

### Optimal

`|dx| + |dy|` is the largest of `s·dx + t·dy` over the four sign pairs, because each term can take its own sign. So the answer is the largest, over sign pairs, of `(s·x_i + t·y_i) + (−s·x_j − t·y_j)` with different postmen. For one direction keep the best value with its postman, and the best value of any other postman. If the best of a direction and the best of the opposite one have different postmen, add them. Otherwise add one best to the other side's second.

## Writing The Solution

Read the input, call `farthestHouses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-two-postmen-farthest-hou-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: keeping only one best value per direction, which fails when both ends belong to one postman.

**When the two ends must differ in group, keep the top two groups.**
