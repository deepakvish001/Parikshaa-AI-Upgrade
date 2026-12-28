## Problem

**Learn a district's hidden set of questions from noisy yields and predict farms that were not measured.**

```text
Input       Output
1           20.000 40.000 40.000 20.000
0 12 4 2
10 55 20
20 nan 20
30 15 20
15 80 20
25 35 20
35 60 20
90 20 40
80 75 40
nan 40 40
70 nan 40
nan 10 40
75 65 40
12 90
88 30
nan 50
33 nan
```

The first reading decides alone: 20 up to 35, 40 from 70 on, and 40 when it is missing. One question with the missing farms on the right gives all four answers.

## Understand The Problem

- The error is measured against the true yield, not against one lucky season.
- Every case must reach the bar, so one bad district is enough to fail.
- The district number tells the learner nothing; the judge uses it to find the true rule.

> **Note:** The luck has a standard deviation of 6, so no training error under about 36 (squared) is honest. A tree that gets 0 there has learnt the weather.

## Coming Up With The Solution

### Example 1: a leaf of many farms

A leaf with one farm is off by the luck of that farm, about 4.8 on average. With 25 farms the luck of the mean is five times smaller: about 1. With 100 farms it is 0.5. So large leaves are good as long as the true yield inside them is the same.

**Why this example?** It shows the bargain in numbers: more leaves follow the rule better, fewer leaves forget the luck better.

### Brute force

Fix the depth by hand and sort each feature again in every node. This works when the guess is right, but the guess comes from outside the data.

### Optimal

For each feature sort once, take running sums, and get the fall of the squared error for every cut with the missing farms left and right. Grow trees of depth 0 to 7 on two thirds of the farms, measure on the last third, and take the best depth. Grow a last tree of this depth on all farms.

## Writing The Solution

Read the input, call `predict_yield`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(depth^2 · p · n log n) and the extra space is O(p · n).

Common mistake: Filling gaps with the column mean. That puts all of them near the line, on one side by chance, while the rule sends them to a side of its own.

**Let the data choose the question, the side of the missing and the size of the tree, and keep some rows to check the last one.**
