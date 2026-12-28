## Problem

**Find the exact slope to the east and to the north at every given point of a hill whose height is a formula with squares and a mixed term.**

```text
Input              Output
2                  7.000000 7.000000
2                  -3.000000 9.000000
1 3 -2 0 5 7       0.000000 0.000000
2 1
0 -1
1
0.5 0 0 -4 0 100
4 9
```

At (2, 1), holding y at 1 gives an east slope of 4 + 3 = 7; holding x at 2 gives a north slope of 6 − 4 + 5 = 7.

## Understand The Problem

- Column 0 is the slope when only `x` moves, column 1 when only `y` moves.
- The slopes change from point to point, because the ground is curved.
- The last number `g` lifts the whole hill and changes no slope.

> **Note:** The two slopes together, written as one row, are called the gradient. The next problems of this chapter use it all the time.

## Coming Up With The Solution

### Example 1: a hill beside a school

Take $h = x^2 - 2xy + 3y$ at (3, 1). Hold y at 1: the formula becomes $x^2 - 2x + 3$ with slope 2x − 2 = 4. Hold x at 3: it becomes 9 − 6y + 3y with slope −3. The answer is 4 and −3.

**Why this example?** The mixed term acts differently in each direction, and holding one letter still makes that easy to see.

### Brute force

Go through the points in a Python loop and apply the power rule to each of the six terms. It is right, but the loop runs six times for each of 20,000 points.

### Optimal

Work out the slopes on paper once. East: 2ax + by + d. North: bx + 2cy + e. Then use the columns `points[:, 0]` and `points[:, 1]` as whole arrays and put the two results side by side as columns.

## Writing The Solution

Read the input, call `two_slopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Dropping the mixed term. It has an x in it and a y in it, so it belongs to both slopes.

**Move one letter, hold the rest still, and an old one-letter slope is all you need.**
