## Problem

**Split the lots into shifts of at least k lots, give each shift to a member, and minimize the total time with handovers.**

```text
Input   Output
3 2 1   9
2 2 5
9 9 4
5 5 5
```

With 3 lots and k = 2 there is room for only one shift, so we compare the three row sums.

## Understand The Problem

- A shift is a run of lots of one member.
- The handover is paid only between two different members.
- Every shift, also the last, has k or more lots.

> **Note:** Two shifts of the same member next to each other are just one long shift.

## Coming Up With The Solution

### Example 1: two members with opposite strengths

Take k = 2, h = 1 and 4 lots. Member 1 needs 1, 1, 6, 6 and member 2 needs 6, 6, 1, 1. A third member needs 9 for each. Member 1 takes lots 1-2 (2 minutes), the handover costs 1, member 2 takes lots 3-4 (2 minutes). The total is 5.

**Why this example?** One member alone would need 14, so the handover clearly pays.

### Brute force

For each end and member try every start of the last shift. That is about 3 · n^2 / 2, more than 10^9 steps.

### Optimal

Let `end[p][i]` be the best time for the first `i` lots when member `p` works on the last shift and it has at least `k` lots. A shift of length above `k` is `end[p][i-1] + t[p][i]`. A shift of exactly `k` lots is the block sum from prefix sums, plus `h` and the best `end[q][i-k]` with `q` not equal to `p`, or nothing before it when `i = k`.

## Writing The Solution

Read the input, call `cheapestShifts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shifts-at-the-one-scale-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: cutting the lots into blocks of exactly `k`. A shift may be longer, and a short tail is not allowed.

**A minimum run length is handled by two moves: extend by one, or jump by exactly k.**
