## Problem

**Reach at least `P` plates with the least money, and among those choices take the most plates.**

```text
Input   Output
4 10    80 11
6 50
5 40
4 30
7 50
```

Packs 6 and 4 cost 80 for 10 plates. Packs 7 and 4 cost 80 for 11 plates. The money ties, so 11 wins.

## Understand The Problem

- Every pack is bought once or not at all.
- More than `P` plates is fine.
- Money is decided first, plates only after that.

> **Note:** The target is a floor, not a ceiling.

## Coming Up With The Solution

### Example 1: a big pack that overshoots

Let P be 8 with packs (4 plates, 30), (4 plates, 30) and (11 plates, 50). The two small packs give exactly 8 for 60. The big pack alone gives 11 for 50, so it is better on both counts.

**Why this example?** A table that stops at exactly P would never look at 11.

### Brute force

Try every set of packs, keep the sets with at least P plates and compare them. That is 2^100 sets for 100 packs, which is impossible.

### Optimal

Let `low[t]` be the least cost of a set with exactly `t` plates. Each pack updates it from large `t` to small, so it is used once. Every cost is positive, so a cheapest set has no pack that could be dropped. Its total is therefore below `P` plus the largest pack, at most 20000. After all packs, scan `t` from `P` to that top. Keep the smallest cost, and move to the later total when the cost is equal. The work is about 2 million steps.

## Writing The Solution

Read the input, call `cheapestFeast`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:feast-packs-at-least-enough-pl-run]]

The time complexity is O(n · (P + m)), m is the largest pack and the extra space is O(P + m).

Common mistake: capping every total at `P`. That finds the money but loses the real number of plates.

**For "at least", find how far past the target an answer can go, then fill that far.**
