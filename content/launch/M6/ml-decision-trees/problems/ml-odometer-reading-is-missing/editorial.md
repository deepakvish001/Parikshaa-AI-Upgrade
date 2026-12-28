## Problem

**Find the cut and the side for the missing readings that lower the Gini impurity the most.**

```text
Input                    Output
2                        35.000000 R 0.489796
7 1                      15.000000 R 0.320000
10 20 nan 30 40 nan 50
0 0 1 0 1 1 1
5 1
30 10 20 40 50
1 0 1 1 1
```

The two missing scooters both need an engine, like those above 35 km, so sending them right makes both piles pure and the fall is the whole impurity, 0.489796.

## Understand The Problem

- All missing readings go to the same side.
- They count for the impurity and for the smallest allowed size of a side.
- With none missing, the bigger side is reported for later.

> **Note:** A missing value often says something by itself. Here an old scooter has a broken odometer more often. Filling in the average reading would hide exactly that.

## Coming Up With The Solution

### Example 1: a pile of two

Readings 10 (fine), 20 (ill), two missing, both ill. The whole impurity is 2 · 0.75 · 0.25 = 0.375. Cut 15, pile left: one fine and two ill against one ill, fall 0.375 − 0.75 · 0.444 = 0.042. Pile right: both sides pure, fall 0.375. The answer is 15, R.

**Why this example?** The cut is the same in both cases; only the side changes the fall ninefold.

### Brute force

For each cut and each side, sort all scooters into two piles again. With 50,000 readings that is 5 billion steps.

### Optimal

Sort the known readings and take running counts. The missing pile is only two numbers. Add them to the left counts or not: that makes two columns of falls, all found at once. Read the table cut by cut, left before right, and take the first value within `1e-9` of the largest.

## Writing The Solution

Read the input, call `cut_with_gaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Leaving `nan` in the array when sorting. NumPy puts it at the end, so the missing always go right without anyone choosing it.

**A missing pile is one more thing that can go left or right: try both.**
