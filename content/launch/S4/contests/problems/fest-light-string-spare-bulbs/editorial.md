## Problem

**Remove every bulb that has its own colour both on the left and on the right, and print what remains.**

```text
Input     Output
abacaba   abcba
```

Colour `a` appears four times, so its two middle bulbs go. Colour `b` appears twice and `c` once, so they stay.

## Understand The Problem

- The left and right bulbs may be far away, not only neighbours.
- All spare bulbs are decided on the original string and removed together.
- A colour that appears once or twice loses nothing.

> **Note:** For one colour, every bulb except the leftmost has an equal bulb on its left, and every bulb except the rightmost has one on its right.

## Coming Up With The Solution

### Example 1: one colour in the middle

Take `pqqqp`. The three `q` bulbs are at positions 2, 3 and 4. Only the middle one has a `q` on both sides. The result is `pqqp`.

**Why this example?** It shows that the two outer bulbs of a colour stay even when they touch the spare one.

### Brute force

For every bulb, look through the whole left part and right part. With 200000 bulbs this can take billions of steps.

### Optimal

So exactly the first and the last bulb of each colour remain. Go through the word once and store, for every letter, its first and last position. Go through it a second time and keep a letter only if the current position is one of those two. There are only 26 letters, so two small arrays are enough.

## Writing The Solution

Read the input, call `keptBulbs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-light-string-spare-bulbs-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping only one bulb of each colour, or looking only at the two neighbours.

**When a rule asks about both sides, the first and last occurrence often answer it.**
