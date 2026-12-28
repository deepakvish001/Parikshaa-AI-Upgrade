## Problem

**Repair a batch gradient descent for a line so that both numbers move together and each point is compared with its own y.**

```text
Input     Output
2         0.866667 0.600000
3 1 0.1   1.324444 0.906667
0 1 2
1 3 5
3 2 0.1
0 1 2
1 3 5
```

The mistakes at the flat line are −1, −3, −5; they give slopes −8.666667 and −6, and a tenth of each is the first move.

## Understand The Problem

- `x` is a column, `y` is flat: together they do not make a list.
- Both slopes belong to the same line, the one before the step.
- The answer is two plain numbers, not arrays.

> **Note:** The broken program finds a good height, because the mean over the n by n table is the same as the mean over the right n mistakes. That is why the fault is easy to miss.

## Coming Up With The Solution

### Example 1: two points with x = −1 and 1

Take y = −2 and 2, rate 0.1. The right mistakes at the flat line are 2 and −2, times x gives −2 and −2, slope −4, so w moves to 0.4. The broken table holds 2 and −2 in each row; every row has mean 0, so w does not move.

**Why this example?** With so few points the whole 2 by 2 table can be written down.

### Brute force

Add up both slopes point by point in plain loops. It is right and slow: 1000 points and 200 steps are 200,000 visits for each case.

### Optimal

Two repairs. Flatten `x` before the loop, so `w * x + b - y` has n numbers. Then take both slopes from these mistakes first, and only after that change `w` and `b`.

## Writing The Solution

Read the input, call `fit_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * steps) and the extra space is O(n).

Common mistake: Flattening the mistakes but multiplying them by the column `x`. That makes an n by n table again, whose mean is the mean mistake times the mean of x.

**Print the shapes first, and let both numbers move at once.**
