## Problem

**Place two perpendicular lines through the well to hold the most trees.**

```text
Input   Output
7       4
0 0
1 2
-2 -4
2 -1
1 0
3 0
4 0
3 6
```

The line (1,2) holds (1,2), (-2,-4) and (3,6). Its perpendicular (2,-1) holds one more tree, so 4.

## Understand The Problem

- A channel is a full line, so trees on both sides count.
- The two channels always cross at a right angle.
- The answer is at least 1.

> **Note:** Two vectors are at right angles when their dot product `a·c + b·e` is zero.

## Coming Up With The Solution

### Example 1: a cross along the axes

Well at (0,0), trees (0,2), (0,-5), (7,0) and (2,2). The reduced lines are (0,1) twice, (1,0) once and (1,1) once. Line (0,1) pairs with (1,0): 2 + 1 = 3. Line (1,1) pairs with (1,-1), which is empty: 1. The answer is 3.

**Why this example?** The trees above and below the well share one line, which the sign rule shows.

### Brute force

Put a channel through each tree and count the trees on it and on the other channel. That is about 900 million checks.

### Optimal

Some best pair of channels holds a tree, so one channel is the line of that tree and the other is fixed. Each line through the well has one integer direction with gcd 1 and a fixed sign, so group the trees by it in a map. The perpendicular of `(a, b)` is `(−b, a)`, since `a·(−b) + b·a = 0`; reduce its sign the same way. Take the best sum of a count and its partner. A line never pairs with itself, so no tree counts twice.

## Writing The Solution

Read the input, call `mostTrees`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-two-crossing-channels-th-run]]

The time complexity is O(n log C) and the extra space is O(n).

Common mistake: adding the two largest groups, which need not cross at a right angle.

**Fix the form of a line first, then the partner is one lookup.**
