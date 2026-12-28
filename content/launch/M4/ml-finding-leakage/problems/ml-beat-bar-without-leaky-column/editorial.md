## Problem

**Predict which new meters fail when some columns of the old rows were filled in only after the failure.**

```text
Input                 Output
1 106                 1 0 1 0
10 4 4
-4 -3 2 25
0 -3 1 32
-4 -3 -5 33
1 -3 1 32
-5 2 1 22
-4 3 2 24
-4 3 3 22
1 -3 -3 33
2 2 1 23
1 2 -5 32
0 1 1 1 0 0 0 1 0 1
1 -3 -4 0
-5 2 2 0
1 -4 -5 0
-6 2 3 0
```

Column 4 is perfect on the old rows and 0 on all new ones, so it is dropped. The other three columns agree on 1, 0, 1, 0.

## Understand The Problem

- Old rows can expose a bad column, because it is far too good there.
- There may be several such columns, or none, and they may fall with the answer.
- Mean and spread for scaling come from the old rows only.

> **Note:** In real work the best test is a question: "Is this value already there at the moment we must predict?"

## Coming Up With The Solution

### Example 1: two columns by hand

Old answers 0, 0, 1, 1. Column P is 2, 3, 8, 9: a cut after 3 gets 4 of 4. Column Q is 5, 1, 4, 9: the best cut gets 3 of 4. If P was filled in later and the new row holds P = 0, Q = 8, then P says 0 and Q says 1. Only Q's word counts.

**Why this example?** The more convincing column is the one to doubt.

### Brute force

Judge each column alone with one cut, drop those that are too good, and let every other column vote with the distance between its two class averages.

### Optimal

Sort a column and run a sum of the answers over it. This gives the score of all cuts at once, and `n` minus that score is the other direction. Drop every column above 90 of 100. Scale the rest with the old rows and fit weights by least squares to -1 and 1. The sign of the sum is the prediction. On the large tests more than 90 of 100 new rows come out right.

## Writing The Solution

Read the input, call `predict_new`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d * n log n + n * d^2) and the extra space is O(n * d).

Common mistake: Removing only the best column. The next leaked one takes over its weight, and nothing gets better.

**When a column is too good to be true, ask when it was filled in.**
