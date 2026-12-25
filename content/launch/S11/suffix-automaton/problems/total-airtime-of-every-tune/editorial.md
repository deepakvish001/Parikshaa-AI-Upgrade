## Problem

**Add, over all different substrings of the song, the number of seconds covered by their occurrences.**

```text
Input   Output
abca    20
```

In "abca" only "a" is heard twice. Every other tune is heard once, so its airtime is its length. The total is 20.

## Understand The Problem

- A tune is counted once, however often it appears.
- Overlapping places do not count a second twice.
- The sum is large, so use 64-bit numbers.

> **Note:** There are about n^2 / 2 different tunes, so they must be handled in groups.

## Coming Up With The Solution

### Example 1: overlapping and separate places

In "aabaa" the tune "aa" ends at seconds 2 and 5. The gap is 3 and the length is 2, so the airtime is 2 + min(3, 2) = 4. The tune "a" ends at 1, 2, 4, 5 with gaps 1, 2, 1, so it gets 1 + 1 + 1 + 1 = 4.

**Why this example?** One gap is wider than the tune and leaves a hole, the others are not.

### Brute force

Take every tune and mark its places. With 100000 notes there are billions of tunes.

### Optimal

For a tune of length L with sorted ends, the airtime is L plus the sum of min(gap, L) over neighbouring ends. All tunes of one automaton state share the ends, and their lengths are all from len(link) + 1 to len. Walk the states from longest to shortest and merge each set of ends into the parent, smaller into larger. A pair of neighbouring ends is born at some state and stays until another end falls between them. All that time it covers one unbroken range of lengths, from the length of the breaking state plus 1 up to its birth length. So store the birth length, and add the sum of min(g, L) over that range with a formula when the pair breaks, or at the root. Each insertion makes and breaks only a few pairs.

## Writing The Solution

Read the input, call `totalAirtime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:total-airtime-of-every-tune-run]]

The time complexity is O(n log^2 n) and the extra space is O(n · 26).

Common mistake: adding every gap again at every state, which is quadratic on a repetitive song.

**Do not recompute what stays the same; add it once when it ends.**
