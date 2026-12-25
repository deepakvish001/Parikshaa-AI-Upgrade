## Problem

**With multipliers used in a cycle modulo a prime, find the first second at which the number is b.**

```text
Input    Output
13 2 9   4
2 5
```

With `p = 13` and the tape 2, 5 the wheel shows 1, 2, 10, 7, 9. So 9 appears first at second 4, after two full turns.

## Understand The Problem

- The tape repeats, so place `r` on it matters as well as the number.
- One full turn multiplies by `A`, the product of all multipliers.
- The second can be as large as about 5 · 10^12.

> **Note:** All numbers on the wheel are between 1 and p - 1, so each multiplier has an inverse.

## Coming Up With The Solution

### Example 1: a tape of two

Take `p = 11`, tape 3, 2 and `b = 7`. Here `A = 6`. Place 0 needs `6^q = 7`. Place 1 needs `6^q = 7/3 = 6`, so `q = 1` and `t = 3`. Since `6^3 = 7`, place 0 gives `t = 6`. The smaller one is 3.

**Why this example?** The earlier place on the tape gives the later second, so places cannot be taken in order.

### Brute force

Turn the wheel second by second. This can take `k·p` seconds, far too many.

### Optimal

Write `t = q·k + r`. We need `A^q = b / pre[r]`, where `pre[r]` is the product of the first `r` multipliers. Write `q = i·m + j` with `j < m`, so `A^(i·m) = b / pre[r] · A^(-j)`. Store all right sides for every `j` and `r` in one table, keeping the smallest `j·k + r`. Then try `i = 0, 1, 2, ...`. The first hit is best, because the stored offset is below `m·k`. The table costs `m·k` and the jumps cost `p/m`, so `m ≈ √(p/k)` gives O(√(pk)).

## Writing The Solution

Read the input, call `firstSecond`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:telegraph-wheel-first-shows-th-run]]

The time complexity is O(√(p·k) + k log p) and the extra space is O(√(p·k)).

Common mistake: running a separate search of size √p for every place. With 3000 places that is over 10^8 steps.

**When one base has many targets, shrink the giant steps' side until both sides cost the same.**
