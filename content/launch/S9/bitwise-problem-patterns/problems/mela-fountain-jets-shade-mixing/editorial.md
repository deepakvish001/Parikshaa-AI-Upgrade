## Problem

**Find all shades after `t` rounds of `a[i] ^= a[i - s]`, done for all `i` together.**

```text
Input        Output
5 1 3        1 3 7 15 30
1 2 4 8 16
```

In sample 1 the reach is 1 and `t = 3` is `11` in binary. A jump of 1 second gives `1 3 6 12 24`. A jump of 2 seconds, with reach 2, gives `1 3 7 15 30`.

## Understand The Problem

- All jets use the shades from before the second.
- Jets `1` to `s` never change.
- `t` can be far larger than `n`.

> **Note:** Jumps can be applied in any order.

## Coming Up With The Solution

### Example 1: two seconds by hand

Take 6, 1, 4 with `s = 1`. After one second: 6, 7, 5. After two: 6, 1, 2. Compare with the start: jet 3 is now `4 ^ 6 = 2`, the start of jet 3 XOR the start of jet 1. Jet 2's shade cancelled out.

**Why this example?** It shows the cancellation that makes the jumps work.

### Brute force

Play every second and watch for a repeated picture. With `n = 70000` and `s = 1` the period is 131072 seconds, far too long to play.

### Optimal

After two seconds jet `i` holds `a[i] ^ a[i-s] ^ a[i-s] ^ a[i-2s]`, which is `a[i] ^ a[i-2s]`. So two seconds are the same rule with reach `2s`. Repeating this, `2^j` seconds are the rule with reach `2^j·s`. Write `t` in binary and apply one jump per set bit, updating from right to left. Once the reach is `n` or more, nothing can change, so at most 17 jumps run.

## Writing The Solution

Read the input, call `finalShades`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-fountain-jets-shade-mixin-run]]

The time complexity is O(n·log n) and the extra space is O(n).

Common mistake: updating from left to right. A jet then reads a neighbour that already changed.

**A rule that cancels its own middle term can be jumped in powers of two.**
