## Problem

**Add the switchboard bills of all wiring plans, modulo 1000000007.**

```text
Input     Output
5         1080
1 2 4 8
```

With 5 stations there are 125 plans. Station 1 has 1, 2, 3 and 4 cables in 64, 48, 12 and 1 plans. Its share is 64 x 1 + 48 x 2 + 12 x 4 + 1 x 8 = 216, and 5 stations give 1080.

## Understand The Problem

- A wiring plan is a tree on `n` labelled stations.
- `price[d]` is paid once for every station that has `d` cables.
- There are `n^(n-2)` plans, far too many to list.

> **Note:** A station is never alone: every station has at least 1 and at most n-1 cables.

## Coming Up With The Solution

### Example 1: four stations

Take 4 stations with prices 1, 10, 100. A plan is a list of 2 numbers from 1 to 4, so there are 16 plans. Station 1 appears 0 times in 9 lists, once in 6 and twice in 1. So its share is 9 + 60 + 100 = 169, and the answer is 4 x 169 = 676.

**Why this example?** All three prices are used, and the three counts 9, 6 and 1 are easy to check by hand.

### Brute force

Try every set of n-1 cables and keep the connected ones. Even 12 stations give about 61 billion plans, so this works only for tiny n.

### Optimal

Do not count plans; count the share of one station. Every plan matches exactly one list of `n - 2` station numbers, and a station with `d` cables appears `d - 1` times in it. So choose `d - 1` of the `n - 2` places for station 1 and fill the other places with any of the other `n - 1` stations. Add `price[d]` times this count for all `d`, then multiply by `n`. Walking d downwards lets the power and the binomial grow one step at a time.

## Writing The Solution

Read the input, call `totalBill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:every-wiring-switchboard-bill-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: dividing a binomial that is already reduced modulo the prime. Division needs a modular inverse.

**In a labelled tree, degree is just how often a number appears in its list.**
