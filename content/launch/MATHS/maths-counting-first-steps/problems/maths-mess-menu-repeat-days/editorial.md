## Problem

**Count the dinner plans that serve the same dish on two neighbouring days.**

```text
Input   Output
4 3     57
```

All plans are 3 × 3 × 3 × 3 = 81. Plans without any repeat are 3 × 2 × 2 × 2 = 24. The answer is 57.

## Understand The Problem

- A plan is ordered: day 1 and day 2 swapped is another plan.
- A dish may be used again on any day.
- One repeat anywhere is enough for a complaint.

> **Note:** With one dish and two or more days, every plan has a repeat, so the answer is 1.

## Coming Up With The Solution

### Example 1: three days and two dishes

With dishes A and B for 3 days there are 8 plans. Only ABA and BAB never repeat on neighbouring days. So 6 plans draw a complaint.

**Why this example?** The list is small, so you can check the subtraction by hand.

### Brute force

Make all `k^n` plans and check every neighbouring pair. With 100000 days this is impossible.

### Optimal

The plans split into two groups that do not overlap: with a neighbouring repeat, and without one. So the first group is everything minus the second. Everything is `k` multiplied `n` times. Without a repeat, day 1 has `k` choices and each later day has `k − 1`, because only yesterday's dish is forbidden. Multiply with the remainder at each step, then subtract and add the modulus so the result is not negative.

## Writing The Solution

Read the input, call `countRepeatPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-mess-menu-repeat-days-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: counting repeating pairs one by one, which counts some plans twice, or printing a negative remainder.

**When "at least one" is hard, count "none" and subtract.**
