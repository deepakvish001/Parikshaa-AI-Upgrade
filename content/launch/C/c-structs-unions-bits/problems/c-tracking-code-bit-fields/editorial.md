## Problem

**How do you keep five small values in 32 bits and change one at a time?**

```text
Input           Output
3 2 0 1 100 1   33557650
E 0             33557658 2 1 1 100 1
T 9             33557657 1 1 1 100 1
G 1048575       33557625 1 1 1 99 1
```

The start code is `2 + 16 + 3200 + 33554432`. Each command changes only its own bits, so the other fields print as before.

## Understand The Problem

- Each field has a start position and a width.
- A value too big for the field loses its high bits.
- The layout of a C bit field in memory is not fixed, so the number is built by hand.

> **Note:** bit 31 belongs to `zone`, so all shifts are on `unsigned` values.

## Coming Up With The Solution

### Example 1: two fields in one byte

Put a 3 bit value and a 5 bit value in one number: `x = a | b << 3`. With `a = 5` and `b = 2`, `x = 21`. To set `b` to 7, clear its bits with `x & 7`, which gives 5, then OR `7 << 3`, which gives 61.

**Why this example?** without the clearing step the old bits of `b` would stay mixed in.

### Brute force

Keep five separate variables and rebuild the number with multiplications. It is clear, and it is a good check.

### Optimal

`unpack` shifts right and masks. `pack` casts to `unsigned`, shifts left and ORs. `apply` can unpack, store the new value into the bit field, and pack again: an unsigned bit field keeps only its low bits by the language's rules, so wrapping costs nothing. Doing it with masks on the number directly is just as good.

## Writing The Solution

Read the input, call `apply`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: adding to `grams` on the whole number, where the carry climbs into `zone`.

**Clear, mask, shift, OR.**
