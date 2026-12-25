## Problem

**Find the fewest buttons that switch off a ring of lamps, or say it is impossible.**

```text
Input    Output
6 2      2
110110
```

Buttons 0 and 3 each cover one lit pair, so 2 presses work. No single window of 2 covers all four lit lamps.

## Understand The Problem

- Each button is used 0 or 1 times, call it `x[i]`.
- Lamp `i` is covered by buttons `i-k+1` to `i`.
- The ring means all indices are taken modulo `n`.

> **Note:** Taking differences loses one condition, so one original lamp must be checked at the end.

## Coming Up With The Solution

### Example 1: a ring of three lamps

Take 3 lamps, `k = 2`, lamps 101. The differences give one cycle. Setting button 0 to 0 gives a set that leaves lamp 0 wrong, so the opposite set is used; its cost is 1, because button 2 alone flips lamps 2 and 0.

**Why this example?** It shows the case where the cheaper bit is not allowed and the cycle must be flipped.

### Brute force

Try all `2^n` sets of buttons. With `n = 200000` this is far beyond any computer.

### Optimal

Xor the conditions of lamps `i` and `i-1`: `x[i] ^ x[i-k] = s[i] ^ s[i-1]`. Stepping by `k` splits the buttons into `g = gcd(n, k)` cycles of `n/g`. Set each cycle's first button to 0 and walk it; if it does not close, print -1. Each cycle costs its ones or its zeros. Lamp 0 is covered by `k/g` buttons of each cycle, so flipping a cycle changes lamp 0 exactly when `k/g` is odd. If lamp 0 is wrong, flip the cycle with the smallest extra cost, or print -1 when `k/g` is even.

## Writing The Solution

Read the input, call `fewestPresses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-lamp-buttons-cycle-showro-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: choosing the cheaper side of each cycle without checking lamp 0.

**When you take differences, keep one original equation to check.**
