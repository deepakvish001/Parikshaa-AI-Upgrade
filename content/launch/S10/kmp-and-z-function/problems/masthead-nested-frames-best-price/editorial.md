## Problem

**Choose nested frames that do not overlap, ending with the whole masthead, so that the total price is largest.**

```text
Input            Output
abacaba          19
5 0 4 0 0 0 10
```

In `abacaba` the borders of the whole word are `aba` and `a`. Both are short enough, and `a` is also a border of `aba`, so all three are taken for 19.

## Understand The Problem

- Each chosen opening is a border of the next one.
- The rule `2 · Li ≤ L(i+1)` forbids overlap.
- A price may be negative, so a length may be skipped.

> **Note:** Borders of a border are borders, so all candidates below length `L` lie on one chain.

## Coming Up With The Solution

### Example 1: equal letters

Take `aaaa` with prices 2, -5, 9, 1. For length 4 only the lengths 1 and 2 are allowed. Length 1 gives 2, and length 2 gives -5 + 2 = -3. So the best total for 4 is 1 + 2 = 3. Length 3 is worth 11, but it overlaps.

**Why this example?** The most valuable border is forbidden, and the longest allowed one is not the best.

### Brute force

For every length, compare each shorter opening with the end. That is cubic, and walking the chain for every length is still quadratic on equal letters.

### Optimal

Let `dp[L]` be the best total whose largest frame is `L`. Keep `best[L] = max(dp[L], best[pi[L]])`, the best over `L` and all its borders. Then `dp[L] = v[L] + best[j]`, where `j` is the longest border of `L` with `2j ≤ L`, and `best[0] = 0`. Find `j` with a second matching pointer: extend it with the new letter like the usual one, then fall back while `2j > L`. It rises by at most one per letter, so the total work is `O(n)`.

## Writing The Solution

Read the input, call `bestPrice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:masthead-nested-frames-best-pr-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `pi[L]` itself, which may overlap, or forcing every border of the chain to be taken. Totals need 64 bits.

**A limit on border length is one more matching pointer.**
