## Problem

**For every limit `L`, find the smallest number of pieces of `s`, each at most `L` long, that give `t`.**

```text
Input   Output
abac    5 3 2 2 2
acaba
```

`abac` contains `ac` and `aba`, so 2 pieces are enough from size 3 on. Size 2 must split `aba`, and size 1 needs 5 single beads.

## Understand The Problem

- A part of a piece is also a piece, so a longer first piece is never worse.
- The numbers never grow when `L` grows.
- If one bead type of `t` is not in `s`, all numbers are -1.

> **Note:** The best plan for `L` can cut at quite different places than the plan for `L + 1`.

## Coming Up With The Solution

### Example 1: a leftover bead that joins the next piece

Take `s = abcab` and `t = abcabc`. Without a limit the plan is `abcab`, `c`. For size 3 it is `abc`, `abc`. For size 2 it is `ab`, `ca`, `bc`, so 3 pieces. Cutting the free plan for size 2 would give 2 + 1 + 1 = 4.

**Why this example?** It shows that the free plan cannot simply be cut.

### Brute force

Walk through the design for each size. If half of the design needs a jump for each bead, that is 50000 jumps for each of 50000 sizes, 2.5 billion steps.

### Optimal

Read both strings backwards through a suffix automaton to get `reach[i]`, the longest piece at position `i`. For size `L` the jump is `min(L, reach[i])`. There are at most `m / L` jumps of exactly `L` beads, together about `m ln m`. A jump with `reach[i] < L` stays the same for all larger sizes. So join `i` to `i + reach[i]` in a union-find that also keeps the number of jumps. The walk for `L` then only makes the full jumps.

## Writing The Solution

Read the input, call `armPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:an-arm-for-every-size-run]]

The time complexity is O(|s| + m log m) jumps, times the small cost of a union-find step and the extra space is O(|s| + m).

Common mistake: shortening the paths of the union-find without adding up the jumps on them.

**Split the steps into few long ones and frozen short ones.**
