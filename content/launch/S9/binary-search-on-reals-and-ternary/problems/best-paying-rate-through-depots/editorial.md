## Problem

**Choose halts from depot 1 to depot n with gaps of at most `hop` to make the ratio of total pay to total minutes largest.**

```text
Input   Output
3 2     2.000000000
4 1 4
2 5 2
```

Halts 1 and 3 give 8 / 4 = 2. Adding depot 2 gives 9 / 9 = 1, which is worse.

## Understand The Problem

- The ratio is of the two totals, not an average of the single ratios.
- Depots 1 and n are always halts.
- `hop` limits how far the next halt may be.

> **Note:** The set of halts is not printed.

## Coming Up With The Solution

### Example 1: a rate tested on three depots

Depots pay 6, 1, 6 with minutes 2, 4, 2 and hop 2. Test r = 2: the values are 2, -7, 2. The best run from 1 to 3 skips depot 2 and sums to 4, so 2 is reachable. Test r = 3: the values are 0, -11, 0, sum 0, so 3 is reachable too. Above 3 the sum is negative.

**Why this example?** It shows how one test turns a ratio into a plain sum.

### Brute force

Try every set of halts. That is 2^(n−2) sets, hopeless beyond about 25 depots.

### Optimal

A run has rate at least r exactly when the sum of `pay − r · minutes` over its halts is at least 0. So for a fixed r we want the largest sum. Let `total[i]` be the best sum of a run ending at depot i. It is its own value plus the largest `total[j]` with j in the last hop places. A deque keeps that maximum in O(1) each. The answer is monotone in r, so bisect 50 times.

## Writing The Solution

Read the input, call `bestRate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-paying-rate-through-depot-run]]

The time complexity is O(n · 50) and the extra space is O(n).

Common mistake: keeping only the best ratio for each depot, or picking the best next depot. A ratio that looks worse now can win after more halts.

**To maximise a ratio, guess the ratio and check a sum.**
