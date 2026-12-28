## Problem

**Send every row from node 0 to its leaf, and report the leaf's number and how many questions were asked.**

```text
Input             Output
1                 0.900000 1
3 2 5             0.400000 2
0 30.00 3 1 0     0.100000 2
1 5.50 2 4 0
-1 0 -1 -1 0.40
-1 0 -1 -1 0.90
-1 0 -1 -1 0.10
30.00 9.00
42.00 5.50
31.00 8.00
```

Row 0 is equal to the first limit, so it goes left and is done after one question. The other two rows need a second question.

## Understand The Problem

- Equal to the limit means left.
- Different rows may stop at different depths.
- A tree of one node is only a leaf: zero questions.

> **Note:** Libraries keep trees in arrays like these because arrays are small, quick to read and easy to save in a file.

## Coming Up With The Solution

### Example 1: two scooters in a queue

Node 0 asks column 0 with limit 10, with leaf 5.0 on its left and node 2 on its right. Node 2 asks column 0 with limit 20 and has leaves 6.0 and 7.0. For rows 8 and 25 the array of places goes 0, 0, then to the first leaf and node 2, then only the second row moves on to 7.0. The questions are 1 and 2.

**Why this example?** One row is done while the other still walks, which is the case that is easy to get wrong.

### Brute force

Follow the rows one by one. With 20,000 rows and a branch of 750 questions these are millions of slow Python steps.

### Optimal

Let `at` hold the node of every row. In each round keep only the rows whose node is not a leaf. Read one number from each of these rows with a pair of index arrays, compare it with the limits of their nodes, and write the next nodes. The rounds are as many as the longest path, and each round is a few array operations.

## Writing The Solution

Read the input, call `walk_down`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * depth) and the extra space is O(n).

Common mistake: Stopping when the first row is at a leaf, or going on with rows at a leaf: their column is -1, which NumPy reads as the last column without any error.

**Move the crowd level by level, and let those who have arrived rest.**
