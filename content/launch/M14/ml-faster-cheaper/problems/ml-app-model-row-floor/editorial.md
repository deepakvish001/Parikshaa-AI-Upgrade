## Problem

**Keep a fixed number of weights, at least `r` in each row, and report what is saved and what is lost.**

```text
Input       Output
1           6 5.125000
2 3 2 3 1   5 -4 0
5 -4 3      0 -2 0
1 -2 0.5
1 1 1
0 2 -1
```

5, -2 and then -4 stay; the other three weights go, which saves 6 multiplications over two inputs.

## Understand The Problem

- Size means absolute value: -4 is stronger than 3.
- `keep` counts the safe weights too.
- The saving follows from the places removed, not from the values.

> **Note:** Without the floor a row of small weights can go empty, and that output is then 0 for every input.

## Coming Up With The Solution

### Example 1: two rows, keep 3, floor 1

Rows (6, 5, 4) and (0.2, 0.1, 0.3). Safe are 6 and 0.3. One place is free, and 5 is the largest of the rest. The new rows are (6, 5, 0) and (0, 0, 0.3). For the input (1, 1, 1) the outputs drop by 4 and 0.3, so the loss is (16 + 0.09) / 2 = 8.045.

**Why this example?** The three largest weights are all in row one, so the floor really changes the answer.

### Brute force

Look through all places for the next largest, again and again. With 160000 weights and 32000 to keep that is over five billion looks.

### Optimal

Sort each row once by falling size with a stable sort and mark the first `r` places. Give those a value of `-1`, flatten the table, sort once more and mark the first `keep - m * r`. A stable sort keeps equal sizes in the order row, then column, which is the tie rule. The change of the outputs is the input times the removed weights alone.

## Writing The Solution

Read the input, call `lighten`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m n log(m n) + b m n) and the extra space is O(m n).

Common mistake: Taking the largest `keep` of the whole layer and then adding the safe ones: more weights stay than allowed.

**First serve the floor, then spend what is left of the budget.**
