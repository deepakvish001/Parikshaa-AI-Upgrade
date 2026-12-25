## Problem

**Find the remainder, mod m, of the block of digits written r times.**

```text
Input   Output
27      6
13 7
```

The block 27 leaves 6 mod 7 and `10^2` leaves 2. 13 is `8 + 4 + 1`, so the answer is glued from those three groups and comes to 6.

## Understand The Problem

- The tag is text written `r` times, not the block multiplied by `r`.
- The tag can have `10^23` digits, so it can never be built.
- Leading zeros of the block are part of the tag.

> **Note:** Writing the digits of `B` after `A` gives `A · 10^len + B`, where `len` is the number of digits of `B`. We call `10^len mod m` the shift of `B`.

## Coming Up With The Solution

### Example 1: two digits, five copies

Take block 3 and 5 copies, with `m = 7`. One copy is 3, two copies are 33, four copies are 3333. Five copies are 3333 followed by 3, that is 33333. Each step needs only the two remainders.

**Why this example?** 5 is `4 + 1`, so it shows how the copies are collected from the bits.

### Brute force

Build the tag and divide it. With `r = 10^18` it does not fit in any memory. Appending copy by copy also needs `10^18` steps.

### Optimal

Read the block once to get its remainder and its shift. A pair (value, shift) for a text can be joined with another: `value = a · shiftB + b` and `shift = shiftA · shiftB`, all mod `m`. Joining a pair with itself doubles the number of copies. Go through the bits of `r`: when a bit is 1, glue the current group to the answer, then double the group. About 60 rounds are enough. All products stay below `10^18`, so 64 bits are fine.

## Writing The Solution

Read the input, call `binNumber`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-seed-tag-repeated-block-run]]

The time complexity is O(length + log r) and the extra space is O(1).

Common mistake: using the geometric series formula with a modular inverse. It breaks when `m` is not prime.

**Join pieces, then double them: repeated text needs only log r steps.**
