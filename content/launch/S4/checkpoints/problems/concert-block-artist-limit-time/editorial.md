## Problem

**Find the most songs in a row with no artist more than c times and a total length of at most limit.**

```text
Input           Output
7 2 20          6
7 3 7 7 3 5 5
4 3 5 2 6 1 2
```

Songs 2 to 7 hold two songs of each of three artists and last 19 seconds, so all 6 fit.

## Understand The Problem

- A block is a continuous part of the playlist.
- Both rules must hold at the same time.
- The answer counts songs, not seconds.

> **Note:** Removing songs from a block can never break a rule, which is why a window works.

## Coming Up With The Solution

### Example 1: a short playlist

Take artists 1, 2, 1, 1 with lengths 3, 3, 3, 3, c = 2 and limit 10. The first three songs take 9 seconds and are fine. The fourth gives artist 1 three songs, so drop song 1. The block is songs 2 to 4, 9 seconds, size 3.

**Why this example?** It shows that only the left end has to move when the new song breaks a rule.

### Brute force

Start at every song and extend until a rule breaks. With a generous limit that is about n²/2, over a billion steps.

### Optimal

Keep a window with a count of songs per artist in a map, and its total length. Add the new song. While its artist now has more than `c` songs, or the total is above `limit`, remove the leftmost song from both. The window is then the longest allowed block ending at this song. Both ends only move forward.

## Writing The Solution

Read the input, call `longestBlock`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:concert-block-artist-limit-tim-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: emptying the whole window when a rule breaks. Many songs at its end were still good.

**When a smaller window is always fine, grow right and shrink left.**
