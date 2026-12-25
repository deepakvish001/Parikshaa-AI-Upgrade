## Problem

**Find the chance that a letter passed left and right reaches office r before office l, while the chances change.**

```text
Input         Output
4 3           570425345
50 50 75 50   332748118
2 1 2 4
1 3 50
2 1 2 4
```

With offices 2 and 3 the ratios are 1 and 1/3, so the top is 1 and the bottom is 1 + 1 + 1/3. The chance is 3/7. After office 3 becomes 50 it is 1/3.

## Understand The Problem

- Only offices strictly between `l` and `r` ever pass the letter.
- The chance from `l` is 0 and from `r` is 1.
- The answer is a fraction, printed modulo 998244353.

> **Note:** The number of passes can be huge, so do not simulate them.

## Coming Up With The Solution

### Example 1: three fair offices in the middle

Take `l = 1`, `r = 5` and all chances 50. Every ratio is 1, so the differences are all equal. From office 2 the chance is 1/4, from office 3 it is 2/4.

**Why this example?** The fair case can be checked in your head, and unequal chances only stretch the differences.

### Brute force

Write every office of the range in terms of one unknown and solve. That is O(n) for each question, about 900 million steps in all.

### Optimal

With `h(i)` the chance from office `i`, `h(i) = p·h(i+1) + (1−p)·h(i−1)`. So `h(i+1) − h(i)` is `(1−p)/p` times `h(i) − h(i−1)`. All differences are one unknown times a prefix product, and they add up to 1. So the answer is `(1 + S(l+1..s−1)) / (1 + S(l+1..r−1))`, where S is the sum of prefix products. For two blocks `P = P1·P2` and `S = S1 + P1·S2`, which a segment tree can keep under changes.

## Writing The Solution

Read the input, call `letterChances`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lost-letter-reaches-head-offic-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: joining blocks in the wrong order. S depends on the order of the offices.

**When steps only go to neighbours, look at the differences.**
