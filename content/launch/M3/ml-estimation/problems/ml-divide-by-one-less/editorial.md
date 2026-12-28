## Problem

**Find what a spread rule with divisor n - c gives on average over all ways to draw, and how far that is from the truth.**

```text
Input      Output
2          12.50000000 -12.50000000
2 2 0      25.00000000 0.00000000
0.0 10.0
2 2 1
0.0 10.0
```

Two of the four ways draw the same slip twice and see no spread at all. That pulls the average down to 12.5 when dividing by 2.

## Understand The Problem

- The box is the whole population, so its own spread divides by `N`.
- The slip goes back each time, so the draws do not depend on each other.
- A positive second number means that the rule guesses too high.

> **Note:** The second number is called the bias of the rule.

## Coming Up With The Solution

### Example 1: the slips 0 and 2

Here the true spread is 1. For n = 2 the sums of squared distances are 0, 2, 2, 0, on average 1. That is (2 - 1) · 1, not 2 · 1.

**Why this example?** It is small enough to list everything, and it already shows the missing 1.

### Brute force

Go through all N^n ways. With 10 slips and 10 draws that is ten billion ways.

### Optimal

Around the true mean, n squared distances average n times the true spread. The drawn mean sits closer to the drawn values, and this takes off n times the variance of the mean, which is exactly one true spread. So n - 1 are left, and the guess averages (n - 1) / (n - c) times the truth. The difference is (c - 1) / (n - c) times the truth.

## Writing The Solution

Read the input, call `average_guess`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N) and the extra space is O(N).

Common mistake: Thinking that n - 1 belongs to every variance. The box is complete, so its spread uses N.

**Measuring from your own mean costs exactly one draw's worth of spread.**
