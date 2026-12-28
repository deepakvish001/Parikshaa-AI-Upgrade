## Problem

**Choose how many places the first two sieves keep so that the right place is shown most often within the time.**

```text
Input       Output
1           2 1 1.000000 10
2 4 2 2 1
5 1 3 12
2 4
1 2
1 2
9 8 2 1
3 9 8 1
5 7 1 9
2 4 6 1
4 6 2 8
1 5 7 2
```

Keeping 2 and then 1 shows both right places in 10 microseconds. Keeping 4 lets in place 3, which the middle model likes too much.

## Understand The Problem

- Each sieve looks only at its own score; the earlier ones are forgotten.
- Only pairs with `show ≤ b ≤ a` inside the budget count.
- The recall is measured after the heavy model, where the rider sees it.

> **Note:** Teams often tune every sieve alone by its own recall. The sums here show why that fails: the sieves share one time budget, and one sieve's guests are the next one's problem.

## Coming Up With The Solution

### Example 1: one search, five places

Cheap order: P, Q, R, S, T, and R is right. Middle order: S, R, T, Q, P. With `a` = 3 the middle order of P, Q, R is R first, so `b` = 1 is enough. With `a` = 5, S comes before R, and `b` = 1 loses it; `b` = 2 is needed, which costs one heavy call more.

**Why this example?** It shows the first size changing what the second must be.

### Brute force

Run all sieves for every pair and search. That sorts the same scores up to 64 times.

### Optimal

Sort by the cheap score once. For each `a` order those places by the middle score once; every `b` is then a first part of that list. Inside it the right place is shown when it is there and fewer than `show` places beat it. Compare whole numbers of hits, then time, then `a`.

## Writing The Solution

Read the input, call `best_sieves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q · n log(n) + x · q · n log(n) + x · y · q · n) and the extra space is O(q · n).

Common mistake: Taking the largest sizes the budget allows, as if more were always better.

**Judge the whole funnel by what comes out of it.**
