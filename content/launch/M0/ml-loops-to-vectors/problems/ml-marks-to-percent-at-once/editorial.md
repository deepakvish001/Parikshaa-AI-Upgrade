## Problem

**Turn every child's marks into a percent, add the same bonus to all, and let nobody go above 100.**

```text
Input      Output
2          100.000000 68.000000 38.000000
3 8        75.000000 0.000000
19 30 12
20 50 40
2 0
7.5 0
10 25
```

In case 1 the children have 95, 60 and 30 percent. The bonus 8 makes them 103, 68 and 38, and the first one is held at 100.

## Understand The Problem

- `got` and `out_of` belong together place by place: the same place is the same child.
- `bonus` is one number, and it is added to the percent, not to the marks.

> **Note:** A computer model does this kind of work all day: the same small step on thousands of numbers. That is why whole-array steps are the first thing to learn.

## Coming Up With The Solution

### Example 1: a small craft test

Marks 8 and 30 out of 10 and 60, bonus 25. The division gives 0.8 and 0.5. Times 100 is 80 and 50. Plus 25 is 105 and 75. Held at 100, the answer is 100 and 75.

**Why this example?** One child passes the limit and the other does not, so the last step is seen doing its work and also leaving a number alone.

### Brute force

A Python loop takes the children one at a time. The answer is right, but Python has to read every step again for each of the 50,000 children.

### Optimal

Write the formula once with the arrays themselves. Division pairs equal places, the single numbers 100 and `bonus` meet every place, and the smaller of each value and 100 is taken place by place. The array never changes its length, so child `i` stays at place `i`.

## Writing The Solution

Read the input, call `percent_marks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Using `min(percent, 100)`. Python's own `min` wants one yes or no for the whole array and stops with an error. `np.minimum` answers place by place.

**Write the step for one child, then give it the whole array.**
