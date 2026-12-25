## Problem

**Add a huge number of presses to a counter whose wheels have different sizes.**

```text
Input     Output
4         1 2 3 1
5 3 4 6
0 1 2 3
100
```

Start with a carry of 100 and go right to left. The wheel of size 6 keeps 1 and passes 17, the wheel of size 4 keeps 3 and passes 4, then come 2 and 1.

## Understand The Problem

- `size[i]` is how many values wheel `i` can show.
- `k` may have 20000 digits, far beyond 64 bits.
- A carry out of the leftmost wheel is thrown away.

> **Note:** The wheels work like the digits of a number, only each place has its own base.

## Coming Up With The Solution

### Example 1: three small wheels

Take sizes 2, 3, 5, all showing 0, and 23 presses. The right wheel keeps 23 mod 5 = 3 and passes 4. The middle keeps 4 mod 3 = 1 and passes 1. The left keeps 1. The wheels show 1 1 3.

**Why this example?** Small numbers let you check by hand that each place only needs the carry from its right.

### Brute force

Do the long division on the decimal digits of the carry, one digit at a time, for every wheel. That is 10000 wheels times 20000 digits, about 200 million slow steps.

### Optimal

For each wheel from the right, let `total = now[i] + carry`. The wheel shows `total mod size[i]` and the new carry is `total / size[i]`. In C++ and C keep the carry as groups of 9 digits: adding is a short loop, and dividing by a size up to `10^9` never passes 64 bits. Java, Python and JavaScript have big integers built in.

## Writing The Solution

Read the input, call `afterPresses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:reservation-window-token-wheel-run]]

The time complexity is O(n · d / 9) and the extra space is O(n + d).

Common mistake: turning `k` into a 64-bit number, or adding the last carry back somewhere.

**A big number divided by a small one is a single pass from the top group down.**
