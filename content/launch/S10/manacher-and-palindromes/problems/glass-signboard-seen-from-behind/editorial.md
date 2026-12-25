## Problem

**Count the pieces that read the same from the front and, reversed and flipped, from behind.**

```text
Input   Output
bodxx   5
```

In `bodxx` the middle letter of an odd piece must be `o` or `x`, which gives the single letters and `bod`. The only even piece is `xx`.

## Understand The Problem

- A piece is good when its `j`-th letter from the left is the flip of its `j`-th letter from the right.
- The middle letter of an odd piece must be its own flip.
- The answer can be near 5 billion, so use 64 bits.

> **Note:** Flipping twice gives the same letter back. This is what keeps mirrored centres equal.

## Coming Up With The Solution

### Example 1: a long run with one pair

In `obdo`, `o` alone counts twice. The centre between `b` and `d` gives `bd`, and growing once more compares `o` with `o`, so `obdo` counts too. The total is 4, and single `b` and `d` add nothing.

**Why this example?** It shows that an even piece works with two different letters, while a lone pair letter never does.

### Brute force

Grow a piece from each of the 2n-1 centres while the ends match. A row of 100000 letters `o` needs about 5 billion steps.

### Optimal

Cutting one letter off both ends of a good piece leaves a good piece, so each centre only needs its largest radius. Add separators so even and odd pieces look alike. If a centre lies inside the rightmost good block found so far, the block maps it to a mirrored centre: start from that radius, cut at the block's edge, then grow. A centre of radius `d` adds `(d+1)/2` pieces. A middle letter with no flip adds nothing.

## Writing The Solution

Read the input, call `mirrorPieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:glass-signboard-seen-from-behi-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: pasting the normal palindrome code, which lets `b` match `b`.

**The radius method works for any matching rule that mirrors consistently.**
