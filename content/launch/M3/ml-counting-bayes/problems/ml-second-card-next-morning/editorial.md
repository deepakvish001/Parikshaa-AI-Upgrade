## Problem

**Find the chance of illness after all the cards of a patient, and the chance that the next card is positive.**

```text
Input            Output
1                0.155172414 0.224137931
3 0.02 0.9 0.1   0.623076923 0.598461538
1 2 2            0.020000000 0.116000000
1 2 1
```

After two positive cards, the ill story has 0.02 · 0.81 = 0.0162 and the healthy one 0.98 · 0.01 = 0.0098. Illness gets 0.0162 / 0.026 = 0.623, and the next card is positive with 0.623 · 0.9 + 0.377 · 0.1 = 0.598.

## Understand The Problem

- The order of the cards does not matter, only how many were positive.
- A negative card is evidence too.
- The next card is not surely right, so its chance lies between `wrong` and `hit`.

> **Note:** The number of ways to order the cards is the same in both stories, so it cancels.

## Coming Up With The Solution

### Example 1: a patient with three cards

Take prior 0.2, hit 0.8, wrong 0.4, and two positives with one negative. The odds start at 0.25. Two positives multiply by 2 each: 1. The negative multiplies by 0.2 / 0.6: 1/3. The chance is 0.25.

**Why this example?** It shows one negative card taking back most of what two positives gave.

### Brute force

Multiply every card into both stories with exact fractions. With a million cards the whole numbers grow to millions of digits.

### Optimal

Only the ratio of the two stories matters. Its log starts at the log odds of the prior, and each kind of card adds a fixed amount, so the counts give the sum at once. The chance is `1 / (1 + exp(-L))`; then mix `hit` and `wrong` with it.

## Writing The Solution

Read the input, call `after_cards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Multiplying plain floats. After some hundred cards both stories are 0 and the answer is `nan`.

**Add evidence in logs, and turn it into a chance only at the end.**
