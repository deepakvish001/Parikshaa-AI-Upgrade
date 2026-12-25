## Problem

**Find the smallest number of replacements that makes the line alternate, when moving the front player to the back is free.**

```text
Input   Output
00111   1
```

One free move turns 00111 into 01110. Only its middle player is wrong, so the cost is 1.

## Understand The Problem

- A free move is a rotation of the string.
- A replacement flips one character.
- The two ends of the line are not neighbours, so for odd length the place where you cut matters.

> **Note:** Free moves and replacements can be done in any order. So choose the rotation first and count its flips after.

## Coming Up With The Solution

### Example 1: an odd line that becomes perfect

Take 01001. It has one pair of equal neighbours. Move three players to the back and read 01010. That line already alternates, so the cost is 0.

**Why this example?** It shows that for odd length a rotation can push the bad pair to the ends, where it no longer counts.

### Brute force

Try all n rotations and count the wrong places each time. At n equal to 100000 this is about 10 billion steps.

### Optimal

Write the line twice. Every rotation is a window of length n in it. There are only two alternating lines, `0101...` and `1010...`. Fix one pattern by the position in the doubled line and keep `d`, the number of places that differ. The other pattern differs in exactly the remaining `n - d` places, so the window costs `min(d, n - d)`. When the window moves, add the entering character and remove the leaving one, using the same position rule for both.

## Writing The Solution

Read the input, call `minSwaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-net-queue-alternate-ha-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: removing the leaving character with the parity of the current position. For odd n it is different.

**A rotation is a window in the doubled string.**
