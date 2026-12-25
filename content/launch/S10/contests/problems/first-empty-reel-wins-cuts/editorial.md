## Problem

**Count the first cuts that make the first crew sure to win.**

```text
Input       Output
5 3         5
7 7 6 7 6
```

All five reels are longer than 3, so the values are the lengths mod 4: 3, 3, 2, 3 and 2. Their XOR is 3. Each reel can move to the value that makes it zero.

## Understand The Problem

- Emptying a reel wins at once, so a reel of at most `k` metres is a free win.
- A cut is a pair of a reel and a length.
- Lengths are too large for a table.

> **Note:** The usual rule "the last move wins" does not apply to the whole pile here.

## Coming Up With The Solution

### Example 1: a raised value

Take k = 3 and reels 6 and 9. The values are 2 and 1, XOR 3. The first reel can go from 2 to 1 by cutting 1 metre. The second must go from 1 to 2: cut 3 metres, leaving 6, which is still longer than 3. So both work.

**Why this example?** It shows that a value can go up.

### Brute force

Search all positions of the game and remember who wins. With lengths up to a billion this is hopeless.

### Optimal

If some reel has at most `k` metres, you empty one of them. Any other cut leaves a short reel for the rival, so the answer is the number of short reels. If all reels are longer, a cut that leaves a short reel loses. So nobody does it, and each reel is really the game on `a - k - 1` metres, taking 1 to `k`. Its Grundy value is `a mod (k + 1)`. A reel wins if the target `value XOR total` is smaller than its value, or is at most `k` and the reel has at least `2k + 2` metres.

## Writing The Solution

Read the input, call `winningCuts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-empty-reel-wins-cuts-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting only targets below the current value, as in Nim.

**First ask which moves no player will make, then the game becomes a familiar one.**
