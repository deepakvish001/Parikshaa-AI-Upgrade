## Problem

**Find the least time to pack m parcels using at most p desks that slow down.**

```text
Input   Output
3 2 5   9
2 1
3 0
1 5
```

With 8 minutes every desk manages 2 parcels, so two desks give 4. With 9 minutes the first desk packs 3 (2+3+4) and the second packs 3 (3+3+3), so 5 are covered.

## Understand The Problem

- `t` is the time of the first parcel and `d` is how much each next one adds.
- Only `p` desks run, and the choice is made by you.
- The desks work together, so the time is the longest among them.

> **Note:** Which desks are best depends on the time you have: a fast but tiring desk wins only for short times.

## Coming Up With The Solution

### Example 1: the fast starter is not the best

Take one plug, 4 parcels, desk A with 1 and 10, desk B with 5 and 0. In 10 minutes A packs only 1 parcel, B packs 2. In 20 minutes B packs 4, so the answer is 20.

**Why this example?** Choosing the desk with the quickest first parcel would give A and a far larger time.

### Brute force

Try each minute, or each set of desks. The answer can be about 500000000000 and the sets are far too many.

### Optimal

If `T` minutes are enough, more minutes are also enough, so search on `T`. For a fixed `T` each desk has its own count: the largest `x` with `x·t + d·x·(x−1)/2 ≤ T`, found by a second binary search. Nothing links the desks, so the best choice is simply the `p` largest counts. If their sum reaches `m`, go lower, else higher. Start the upper end with the time one desk needs alone, and use 64-bit numbers.

## Writing The Solution

Read the input, call `fastestPacking`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:packing-desks-that-slow-down-run]]

The time complexity is O(n · log m · log A + n log n · log A), A is the answer and the extra space is O(n).

Common mistake: picking the desks before the search, by their first time.

**Fix the time first; then the choice of workers becomes a simple sort.**
