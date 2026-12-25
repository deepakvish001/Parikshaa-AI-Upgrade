## Problem

**Add the bright time of every choice of `k` diyas.**

```text
Input   Output
3 2     5
0 4
2 6
3 5
```

With `k = 2` there are 3 choices. Their common burning times are [2,4], [3,4] and [3,5], so 2 + 1 + 2 = 5.

## Understand The Problem

- `l[i]` and `r[i]` are the two ends of the burning time of diya `i`.
- Bright needs two chosen diyas at once.
- The sum is huge, so only the remainder is printed.

> **Note:** The end moment itself has no length, so touching diyas add nothing.

## Coming Up With The Solution

### Example 1: three diyas, two chosen

Diyas [0,3], [1,5], [2,4]. From 1 to 2 two burn: 1 bright choice. From 2 to 3 three burn: all 3 choices. From 3 to 4 two burn: 1 choice. The sum is 1 + 3 + 1 = 5.

**Why this example?** The middle piece has more than two burning diyas, where counting pairs and counting choices differ.

### Brute force

Measure the bright time of each choice. There can be far more choices than any computer can list.

### Optimal

Turn the sum around: each moment adds the number of choices that are bright then. Between neighbouring end points the number `c` of burning diyas is fixed. Choices with at least two of them are all `C(n, k)`, minus `C(n-c, k)` with none, minus `c·C(n-c, k-1)` with exactly one. Multiply by the length of the piece. Sort the end points once and sweep, keeping `c`.

## Writing The Solution

Read the input, call `totalBright`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-diyas-burning-bright-time-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: counting `C(c,2)·C(n-2,k-2)`, which counts one choice several times.

**Ask how much each moment gives to the sum, not how much each choice has.**
