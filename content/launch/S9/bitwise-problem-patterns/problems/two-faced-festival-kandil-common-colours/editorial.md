## Problem

**Choose one side of every lantern to make the AND as large as possible, with the fewest turns.**

```text
Input     Output
3         12 1
13 3 12
2 14 4
```

The fronts are 13, 3, 12 and the backs 2, 14, 4. Turning only the middle lantern shows 13, 14 and 12, and their AND is 12. Nothing gives 13 or more.

## Understand The Problem

- Each lantern gives exactly one of its two codes.
- The AND keeps a bit only if every shown code has it.
- The second number counts lanterns that show the back.

> **Note:** A bit `2^k` is larger than all lower bits added together, so a high bit is never given up for low ones.

## Coming Up With The Solution

### Example 1: two lanterns, one trap

Take fronts 2, 1 and backs 1, 2. Bit 1 is possible: show 2 and 2. Bit 0 alone is possible too, with 1 and 1. But both bits together need one side equal to 3, and there is none. So the glow is 2, with one turn.

**Why this example?** Each lantern has both bits somewhere, yet not on one side.

### Brute force

Try all choices of sides. With 50000 lanterns there are 2^50000 of them, which is impossible.

### Optimal

Keep `glow`, the bits already won. For bit 29 down to 0, let `want = glow | (1 << bit)`. It is possible if every lantern has `f & want == want` or `b & want == want`, and lanterns do not disturb each other. If so, `glow = want`. At the end, a lantern needs turning only if its front does not contain `glow`.

## Writing The Solution

Read the input, call `bestGlow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-faced-festival-kandil-comm-run]]

The time complexity is O(30 n) and the extra space is O(1).

Common mistake: testing each bit alone, which may take the two bits from different sides of one lantern.

**For the largest AND or OR, fix the answer from the top bit and check each prefix.**
