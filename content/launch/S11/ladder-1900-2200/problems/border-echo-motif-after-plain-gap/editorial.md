## Problem

**Count motifs that are woven again after exactly `g` knots, with at most one different knot.**

```text
Input     Output
7 1       6
abcxabd
```

Five echoes of one knot and one of three knots give 6.

## Understand The Problem

- `g` is the number of knots skipped, so the copies start `L + g` apart.
- One knot may differ, at any place in the copy.
- Echoes are told apart by start and length.

> **Note:** For a fixed `L`, the question is about the positions where `s[i]` differs from `s[i+d]`: a window of length `L` may hold at most one of them.

## Coming Up With The Solution

### Example 1: counting at one mark

Take `L = 4` and a mark `p`. Say 2 knots match before `p` and then comes a mismatch, and 3 knots match from `p` on. A window starting `x` knots before `p` has `4 - x` knots ahead. With `x` at most 2 it has no mismatch behind, and `4 - x` at most 3 needs `x` at least 1.

**Why this example?** It shows how one mark settles a whole range of starts at once.

### Brute force

Compare the two groups for every start and length. That is about `n^3`, and even a sliding window for each length is about 600 million steps in all.

### Optimal

For each `L`, mark positions `0, L, 2L, ...`. A window of length `L` holds exactly one mark, at offset `x`. From the mark, find the matching lengths before the first and second mismatch, forwards as `f1, f2` and backwards as `b1, b2`, capped at `L` and `L-1`. With no mismatch behind, `x ≤ b1` and `L - x ≤ f2`. With one behind, `b1 < x ≤ b2` and `L - x ≤ f1`. Both are intervals. All lengths together have about `n ln n` marks.

## Writing The Solution

Read the input, call `countEchoes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:border-echo-motif-after-plain-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: letting a window be counted at two marks by looking back `L` knots.

**One mark every `L` turns "all windows" into `n / L` questions.**
