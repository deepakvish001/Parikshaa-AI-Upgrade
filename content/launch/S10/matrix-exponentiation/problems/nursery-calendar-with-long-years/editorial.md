## Problem

**Follow the two plant counts for `n` months of a calendar in which every `k`-th year has one extra month.**

```text
Input         Output
2 7 2 3 0 1   116
2 1
```

Years 1 and 2 use 5 months together, and 2 months of year 3 remain. Going through them gives 116 plants.

## Understand The Problem

- One month is a fixed change of the pair (young, grown).
- The cutting numbers repeat every year, and the long year repeats every `k` years.
- `n` can be 10^18, so months cannot be visited one by one.

> **Note:** A month with number `x` sends (young, grown) to (x·grown, young + grown).

## Coming Up With The Solution

### Example 1: a calendar of one month

Take one month with number 2, `d = 1`, `k = 2`, starting with one grown plant. Year 1 gives (2, 1). Year 2 gives (2, 3) and then, in the extra month, (3, 5). After 3 months there are 8 plants.

**Why this example?** It shows that the extra month changes the state and also takes one of the `n` months.

### Brute force

Visit month after month and update the two numbers. This is `O(n)`, far too slow for 10^18.

### Optimal

Write each month as a 2 by 2 matrix. Multiply the months in order into the year matrix `Y`, each new one on the left. A block of `k` years is `k·m + 1` months long, and its matrix is `E · Y^k`, where `E` is the extra month. Find `Y^k` by repeated squaring. Raise the block to `n` divided by its length. For the months left, apply `Y` to the number of full years, then the first few months one by one. What is left is always shorter than a block, so no extra month hides in it.

## Writing The Solution

Read the input, call `plantsAfter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:nursery-calendar-with-long-yea-run]]

The time complexity is O(m + log n) and the extra space is O(1).

Common mistake: counting a block as `k·m` months, or multiplying matrices in the wrong order.

**A pattern inside a pattern is a power inside a power.**
