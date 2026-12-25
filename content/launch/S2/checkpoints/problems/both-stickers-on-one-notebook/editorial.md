## Problem

**Count the numbers from 1 to n that both a and b divide.**

```text
Input       Output
200 18 30   2
```

The first number that 18 and 30 both divide is 90. The next is 180. The one after that, 270, is past 200. So the answer is 2.

## Understand The Problem

- `n` is the number of notebooks.
- `a` decides the star stickers and `b` the moon stickers.
- A notebook with both stickers is divisible by both.

> **Note:** `n` can be a thousand million, so checking every notebook one by one is slow.

## Coming Up With The Solution

### Example 1: two small numbers that share a divisor

Take `n = 30`, `a = 4` and `b = 6`. The star numbers are 4, 8, 12, 16, 20, 24 and 28. The moon numbers are 6, 12, 18, 24 and 30. Only 12 and 24 are in both lists. The lcm is 12 and `30 // 12` is 2.

**Why this example?** Here `a * b` is 24, which would give only 1, so the common divisor matters.

### Brute force

Visit every multiple of `a` up to `n` and test whether `b` divides it. With `a = 1` and `n` near a thousand million this is far too slow.

### Optimal

A number that both divide is a multiple of their lcm, and every multiple of the lcm works. Find the gcd with the repeated remainder step, then `lcm = a // gcd * b`. The number of multiples of the lcm up to `n` is `n // lcm`.

## Writing The Solution

Read the input, call `bothStickers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:both-stickers-on-one-notebook-run]]

The time complexity is O(log min(a, b)) and the extra space is O(1).

Common mistake: using `a * b` as the lcm. It is right only when `a` and `b` share no divisor.

**Both conditions together mean multiples of the lcm.**
