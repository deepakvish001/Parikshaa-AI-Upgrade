## Problem

**Find the chance of every finishing position of size 1.**

```text
Input   Output
2       665496236 332748118
1 2
```

Size 1 has one screw of three, so it is the last screw with chance 1/3.

## Understand The Problem

- All orders of the screws are equally likely.
- A size is done when its last screw leaves the bin.
- The position of size 1 is 1 plus the number of sizes done before it.

> **Note:** The events "size i is done before size 1" are not independent: they share the screws of size 1.

## Coming Up With The Solution

### Example 1: three equal sizes

Take 2, 2 and 2 screws. By symmetry each position has chance 1/3. A group of one other size gives 2/4, and there are two of them: 1. The group of both gives 2/6. For exactly zero: 1 - 1 + 1/3 = 1/3.

**Why this example?** The alternating sum with all three group sizes is easy to check here.

### Brute force

Follow the process over all vectors of remaining screws; this grows as a product of the counts.

### Optimal

For a group `T` of other sizes, size 1 outlasts all of `T` exactly when the last screw among `T` and size 1 is of size 1: chance `c1 / (c1 + s)`, where `s` is the total of `T`. Let `G(j)` be the sum over all groups of `j` sizes. The chance depends only on the total, so count groups by size and total with a 0/1 knapsack. A case with exactly `t` earlier sizes is counted `C(t, j)` times in `G(j)`. Undoing this gives `E(r) = Σ (-1)^(j-r) · C(j, r) · G(j)`. The answer for `k` is `E(k - 1)`.

## Writing The Solution

Read the input, call `runOutChances`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:screw-size-runs-out-turn-run]]

The time complexity is O(m² · S), S is the total number of screws and the extra space is O(m · S).

Common mistake: using `G(r) - G(r+1)` without the binomials, or multiplying separate chances for each size.

**"Outlasts all of T" is easy; "exactly r before" comes from it by inclusion-exclusion.**
