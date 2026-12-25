## Problem

**Find the longest plan of strictly growing packets and count such plans.**

```text
Input       Output
5 3         3 3
1 3 3 5 7
```

Set 1 starts a plan. Sets 3 and 5 follow it, with two packets of 3. Set 7 follows any of them. So there are 3 plans of length 3.

## Understand The Problem

- Each next packet contains the previous one and something more.
- Equal packets can never follow one another, but they give different plans.
- Only plans of the largest length are counted.

> **Note:** The order of the numbers is a safe order: a set inside `v` is always a smaller number.

## Coming Up With The Solution

### Example 1: sets with a jump

Packets are 0, 6 and 6 with 3 nutrients. Set 0 has length 1 and 1 plan. There is no set with one nutrient less than 6 in the store, but 0 lies inside 6. So set 6 has length 2 and 1 · 2 = 2 plans.

**Why this example?** It breaks the idea of only removing one nutrient per step.

### Brute force

Compare every pair of packets, 10^10 pairs. Walking all submasks of each set needs about 129 million steps, too slow in a slow language.

### Optimal

For `v` we need the best length and the number of plans over all proper subsets of `v`, and these values are only known after those sets are done. Keep `part[i][v]`: the best over subsets of `v` that may differ from `v` only in bits below `i`. Every proper subset has a highest bit `i` it lacks, so it lies in exactly one `part[i][v without bit i]`. Merge these: longer wins, equal lengths add their counts. The value of `v` is one more than that length, and the count is multiplied by the number of packets of `v`. Then fill `part[i][v]` from `v` itself and lower parts.

## Writing The Solution

Read the input, call `longestPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-richer-and-richer-mix-run]]

The time complexity is O(n + 2^m · m) and the extra space is O(2^m · m).

Common mistake: stepping down one bit and adding the counts of all one-bit-smaller sets, which misses jumps and can count a set twice.

**When the DP feeds itself, build the subset sums layer by layer as you go.**
