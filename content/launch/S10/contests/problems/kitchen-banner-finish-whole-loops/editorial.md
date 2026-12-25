## Problem

**Add the fewest letters to the end of `s` so that it becomes a block written at least twice.**

```text
Input   Output
ababa   1
```

`ababa` fits the block `ab`. Three copies make 6 letters and the recording has 5, so 1 letter is missing.

## Understand The Problem

- The recording starts at the first letter of the first copy.
- The block is unknown; you may choose any block that fits the recording.
- Two copies are the minimum, even if the recording is one clean word.

> **Note:** A block fits exactly when every letter of `s` equals the letter one block length before it. Such a length is a period of `s`.

## Coming Up With The Solution

### Example 1: a longer block ends sooner

Take `abcabcaabcabcaa`, 15 letters. Block length 7 fits, but it needs 3 copies, 21 letters, so 6 are missing. Block length 10 also fits, and 2 copies are 20 letters, so only 5 are missing.

**Why this example?** The shortest block is not the best one here, which is the trap of this problem.

### Brute force

Try every number of added letters and every block length, comparing letters each time. For `2·10^5` letters this is far too slow.

### Optimal

Compute the prefix function. Its last value is the longest border, and following `pi[border - 1]` lists every border. Each border gives a period `p = n - border`. For that period the banner needs `max(2, ceil(n / p))` copies. Take the smallest number of missing letters over all periods; the whole length `n` is also a period.

## Writing The Solution

Read the input, call `lettersLeft`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kitchen-banner-finish-whole-lo-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: stopping at the smallest period. A longer period can need a shorter total length.

**When every possible block length matters, walk the whole chain of borders.**
