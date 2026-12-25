## Problem

**Split all crates between two brothers so that the two totals differ as little as possible.**

```text
Input     Output
4         1
7 5 4 3
```

The crates are 7, 5, 4 and 3 kg, 19 kg in all. An odd total cannot be split evenly. The shares 9 and 10 are possible, so the answer is 1.

## Understand The Problem

- All crates must be given out.
- The number of crates per brother does not matter.
- You print only the difference, not who gets which crate.

> **Note:** Decide only what Raju gets; Sonu gets everything else.

## Coming Up With The Solution

### Example 1: a case where giving the next heaviest crate to the lighter side fails

Take crates 5, 5, 4, 3 and 3, total 20. Half is 10. The table finds 10 as 4 + 3 + 3, and the other two crates give 5 + 5. The difference is 0. Handing crates out from the heaviest to the lighter side gives 5, 5, then 4 to one, 3 to the other, and 3 to make 11 and 9, a difference of 2.

**Why this example?** It shows that a quick greedy rule can miss the best split.

### Brute force

Try every set of crates for Raju. With 100 crates there are 2^100 sets.

### Optimal

If the lighter share is `s` and the total is `S`, the difference is `S - 2s`. So we want the largest `s` that is not above `S / 2` and that some crates can make. Keep a true/false table for totals 0 to `S / 2`. For each crate, update it from large totals to small. Then take the largest true total.

## Writing The Solution

Read the input, call `smallestGap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:brothers-split-harvest-crates-run]]

The time complexity is O(n · S), S is the total weight and the extra space is O(S).

Common mistake: trusting a greedy rule that always gives the next crate to the lighter brother.

**Closest split means the subset sum nearest to half.**
