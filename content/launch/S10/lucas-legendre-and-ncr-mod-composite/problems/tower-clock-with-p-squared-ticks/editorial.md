## Problem

**Find C(n, k) modulo p² and print it as an hour and a minute.**

```text
Input   Output
5 4     1 1
4 2     0 0
25 1    0 3
19 9    0 1
9 4
```

With p = 5 a turn is 25 minutes. 92378 = 25 · 3695 + 3, so the third question shows hour 0 and minute 3.

## Understand The Problem

- One prime `p` serves all questions.
- The clock reading is the remainder modulo `p²`, written as `h·p + m`.
- A reading of 0 0 means `p²` divides `C(n, k)`.

> **Note:** A table of p² entries is near 900 million, so it cannot be built.

## Coming Up With The Solution

### Example 1: a short block after one full block

Take p = 5 and the product of 6, 7: these are 1·5+1 and 1·5+2. Here r = 2, so r! = 2 and H = 1 + 3 = 4 modulo 5. The rule gives 2 · (1 + 5 · 4) = 42, which is 17 modulo 25, and 6 · 7 = 42 as well.

**Why this example?** It shows where the correction comes from: the block number q = 1 matters.

### Brute force

Compute the number exactly and take the remainder. For n near 10^18 the number is far too long.

### Optimal

The count v of p in C(n, k) is the sum of the block counts of n minus those of k and n-k. If v is 2 or more the answer is 0. Remove every p from n!: the multiples of p give (n//p)! again, and the rest is full blocks and a short block. The product of (tp+j) over j below p is (p-1)! modulo p², because the sum of all inverses is 0 modulo p. The short block is r! · (1 + q·p·H). Precompute r! and H up to p, repeat on n//p, then join the three factorials with an inverse and multiply by p^v.

## Writing The Solution

Read the input, call `clockReadings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tower-clock-with-p-squared-tic-run]]

The time complexity is O(p + t · log n) and the extra space is O(p).

Common mistake: using only r! for the short block, which is right modulo p but wrong modulo p².

**One extra term, a sum of inverses, lifts the factorial from modulo p to modulo p².**
