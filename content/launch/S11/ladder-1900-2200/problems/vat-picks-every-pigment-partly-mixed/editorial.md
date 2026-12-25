## Problem

**Count the non-empty groups of vats in which every pigment is present in some vat and missing from some vat.**

```text
Input   Output
2 3     2
1 2 3
```

With vats 1, 2, 3 the pair (1, 2) has both pigments present and both missing somewhere. All three also work. The count is 2.

## Understand The Problem

- A group is a set of positions, so equal blends give different groups.
- Plain water, the number 0, is a normal vat.
- A single vat can never work, because a pigment cannot be both present and absent in it.

> **Note:** For one non-empty group, "present in none" and "present in all" never happen together.

## Coming Up With The Solution

### Example 1: one pigment, several vats

Take `k = 1` and vats 0, 0, 1. All non-empty groups number 7. Groups without the pigment are the groups of the two 0 vats: 3. Groups where all have it: 1. So 7 - 3 - 1 = 3.

**Why this example?** One pigment shows the three states before they are multiplied out.

### Brute force

Try all `2^n` groups. That is hopeless for 100000 vats.

### Optimal

For each pigment, the indicator "good" equals 1 minus "no vat has it" minus "every vat has it". Multiply this over all pigments. Each term fixes some pigments to absent or present and leaves the rest free. If `c` vats fit the fixed pattern, it has `2^c - 1` groups, with sign minus for an odd number of fixed pigments. Count vats per blend. Then split on one bit: the free table is low half plus high half, and the two halves are the fixed tables. Recurse. There are `3^k` leaves, about 1.6 million.

## Writing The Solution

Read the input, call `countPicks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:vat-picks-every-pigment-partly-run]]

The time complexity is O(n + 3^k) and the extra space is O(2^k).

Common mistake: using `2^c` and forgetting to remove the empty group, or treating equal blends as one vat.

**Two ways to fail for a bit give three states for that bit, and `3^k` is small for small `k`.**
