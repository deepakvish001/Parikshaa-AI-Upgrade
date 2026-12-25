## Problem

**Repaint as few flags as possible so that every window of each given length reads the same both ways.**

```text
Input   Output
5 1     3
abcab
3
```

The only rule has length 3, so each flag must match the flag two places further. That gives two groups by place, and each keeps one colour.

## Understand The Problem

- A rule of length `k` covers all `n - k + 1` windows.
- Repeated lengths change nothing.
- Only which flags must be equal matters.

> **Note:** The length `n` has just one window, so it is a different kind of rule.

## Coming Up With The Solution

### Example 1: a row of 5 flags with one even rule

Take 5 flags and `k = 4`. The first window says flag 1 equals flag 4 and flag 2 equals flag 3. The second says flag 2 equals flag 5 and flag 3 equals flag 4. Together all five flags are one group.

**Why this example?** An even rule with two windows already joins everything.

### Brute force

Join mirrored places of every window in a union-find. With `k` near `n / 2` this is billions of joins.

### Optimal

Two windows next to each other tie flag `i` to flag `i + 2`. For an odd `k` from 3 to `n - 1` that is all, so the groups are the odd places and the even places. For an even `k` below `n`, a mirrored pair also has different parity, so all flags join. The length `n` ties flag `i` to flag `n + 1 - i`. When it meets an odd rule and `n` is even, mirrored flags have different parity, so the two groups join. In each group keep the most common colour.

## Writing The Solution

Read the input, call `fewestRepaints`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:camp-flags-mirror-window-rules-run]]

The time complexity is O(n + m) and the extra space is O(n).

Common mistake: treating the length `n` like the shorter lengths, or forgetting that it can join the two parity groups.

**Find what the rules force to be equal, then count colours.**
