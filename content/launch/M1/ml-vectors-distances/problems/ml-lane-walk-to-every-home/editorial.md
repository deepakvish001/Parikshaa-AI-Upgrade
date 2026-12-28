## Problem

**Find the length of the walk along the lanes from one shop to each home of a table.**

```text
Input         Output
2             7.000000 1.000000 3.000000
3 2           6.000000
1.0 1.0
4.0 5.0
0.0 1.0
1.0 -2.0
1 3
0.0 0.0 2.0
3.0 1.0 0.0
```

The first home is 3 metres east and 4 metres north, and no shortcut is allowed, so its walk is 7.

## Understand The Problem

- A row is one home, a column is one direction.
- The answer has as many numbers as there are rows.
- A step west is as long as a step east.

> **Note:** Taking a list away from every row of a table without a loop is called broadcasting. It works here because the shop and a row have the same length.

## Coming Up With The Solution

### Example 1: two homes from a shop at 2, 2

Homes 5, 1 and 0, 2. The differences are 3, -1 and -2, 0. The sizes are 3, 1 and 2, 0. Adding along each row gives 4 and 2.

**Why this example?** Adding down the columns would give 5 and 1: two numbers again, but both wrong.

### Brute force

Use two loops, one over the homes and one over the directions. It does `n · d` small steps in Python, about 60,000 here, and grows slow on a real map.

### Optimal

Subtract the shop from the whole table, take the sizes, and add along each row. The number of steps is the same, but NumPy does them in compiled code.

## Writing The Solution

Read the input, call `lane_walks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d) and the extra space is O(n · d).

Common mistake: Adding along the wrong axis. When there are as many homes as directions the shape looks right, so test with a table that is not square.

**Ask which axis must disappear, and add along that one.**
