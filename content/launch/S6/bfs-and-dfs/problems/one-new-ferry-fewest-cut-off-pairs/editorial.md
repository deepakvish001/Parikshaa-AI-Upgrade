## Problem

**Find the fewest cut off pairs after adding at most one ferry.**

```text
Input   Output
7 3     11
1 2
2 3
4 5
```

Groups of sizes 3, 2, 1 and 1 exist. A ferry between the first two makes a group of 5. It holds 10 of the 21 pairs, so 11 stay cut off.

## Understand The Problem

- A pair is cut off when the two islands are in different groups.
- The new ferry can merge only two groups.
- The answer may need 64 bits: 10^5 lonely islands give about 5 × 10^9 pairs.

> **Note:** Where inside a group the new ferry lands makes no difference.

## Coming Up With The Solution

### Example 1: three groups

Take sizes 4, 3 and 2, so n = 9 and 36 pairs. Joining 4 and 3 saves 12 more pairs, 4 and 2 saves 8, and 3 and 2 saves 6. The best choice leaves 36 - 21 - 1 = 14.

**Why this example?** Merging groups of a and b saves a × b pairs, so the two largest save the most.

### Brute force

Find the groups by copying labels, then try every pair of groups. With 100000 lonely islands there are about 5 billion pairs of groups.

### Optimal

Explore each group with a stack and note its size. Sort the sizes and add the largest two together. All pairs are n(n-1)/2. Take away z(z-1)/2 for each group of size z. What remains are the cut off pairs.

## Writing The Solution

Read the input, call `cutOffPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-new-ferry-fewest-cut-off-p-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: holding the pair count in a 32-bit integer.

**Merging groups of sizes a and b connects a times b new pairs.**
