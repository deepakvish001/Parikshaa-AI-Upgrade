## Problem

**Rebuild the row of shades from the XOR of neighbours, with the smallest total and then the smallest first shade.**

```text
Input   Output
4       5 0 0 0
5 0 0
```

The notes are 5, 0, 0. If the row starts at 0 it is 0, 5, 5, 5. Three of the four values use bits 0 and 2, so it pays to flip them, and the row becomes 5, 0, 0, 0.

## Understand The Problem

- A note `d[i]` fixes how shade `i + 1` differs from shade `i`.
- So one choice, the first shade, fixes the whole row.
- With one dot there are no notes and the answer is 0.

> **Note:** XOR with the same number twice gives the value back, which is why one pass rebuilds the row.

## Coming Up With The Solution

### Example 1: three dots, two notes

Take notes 6 and 3. Starting from 0 the row is 0, 6, 5. Bit 0 is on in one value of three, so leave it. Bit 1 is on in one, so leave it. Bit 2 is on in two, so set it in the first shade. XOR with 4 gives 4, 2, 1.

**Why this example?** Only one bit passes the half mark, so you see bits being decided separately.

### Brute force

Try every first shade up to the next power of two. With large notes that is about a billion rows of 70000 dots, far too slow.

### Optimal

Let `p[0] = 0` and `p[i] = p[i-1] ^ d[i-1]`. Every row is `p[i] ^ x` for the first shade `x`. The total is a sum over bits, and bit b of `x` changes only bit b. If `ones` values of `p` have the bit, leaving it costs `ones` copies and setting it costs `n − ones`. Set it only when `2·ones > n`. On a tie leave it, which keeps the first shade small.

## Writing The Solution

Read the input, call `restoreRow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rangoli-shades-from-neighbour-run]]

The time complexity is O(30 n) and the extra space is O(n).

Common mistake: setting the bit on an exact half, which does not lower the total but raises the first shade.

**When one hidden start fixes everything, choose its bits one at a time.**
