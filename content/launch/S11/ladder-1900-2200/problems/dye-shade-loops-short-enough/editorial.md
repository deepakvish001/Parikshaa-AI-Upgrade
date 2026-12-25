## Problem

**Count the loops of `x → a·x mod m` whose length is at most `T`.**

```text
Input    Output
12 5 1   4
```

With `m = 12` and `a = 5`, a shade is fixed when `4x` is divisible by 12, so `x` is a multiple of 3. That gives 4 loops of length 1.

## Understand The Problem

- Because `a` and `m` share no factor, stirring can be undone, so the shades split into loops.
- `T` only says which loops count.
- `m` is far too large to walk.

> **Note:** Loops of different shades can have very different lengths, so one order for all of `m` is not enough.

## Coming Up With The Solution

### Example 1: 9 shades and a = 4

Take `m = 9`, `a = 4`. Shade 0 is a loop. Shades 3 and 6 have `gcd` 3: `4·3 = 12`, which is 3, so each is a loop of length 1. The other six shades follow `1 → 4 → 7 → 1`, so they make 2 loops of length 3. With `T = 2` the answer is 3.

**Why this example?** It shows that shades with a larger gcd close sooner.

### Brute force

Follow each new shade until it comes back. This is `O(m)`, up to 10^12 steps.

### Optimal

`gcd(x, m)` never changes. Write `x = (m/d)·y` with `y` coprime to `d`. Stirring multiplies `y` by `a` modulo `d`, so every loop in this group has length equal to the order of `a` modulo `d`, and there are `phi(d)/order` loops. The order modulo `d` is the lcm of the orders modulo its prime powers. Modulo a prime `p`, start from `p-1` and remove prime factors while the power stays 1. For higher powers of `p`, multiply by `p` while the power is not 1. Then build all divisors.

## Writing The Solution

Read the input, call `shortLoops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dye-shade-loops-short-enough-run]]

The time complexity is O(sqrt(m) + D · log m) and the extra space is O(D).

Common mistake: using the order modulo `m` for every group, or forgetting that the order can grow with higher prime powers.

**Group by gcd with the modulus, and each group is a clean group of units.**
