## Problem

**Split the words into two lines so that the longer line is as short as possible.**

```text
Input     Output
4         8
4 3 2 5
```

With one space counted for each word the items are 5, 4, 3 and 6. Half of their total 18 is 9, and 5 + 4 reaches it. Each line is 9 - 1 = 8.

## Understand The Problem

- The order of words is free, so only which line a word goes to matters.
- A line with k words has k - 1 spaces.
- The limit on the sum, not on n, is what helps.

> **Note:** Adding 1 to every word turns the width of a line into its sum minus 1.

## Coming Up With The Solution

### Example 1: ten equal words

Ten words of 2 letters are ten items of size 3. Bundle them as 1, 2, 4 and 3 words, so the sizes are 3, 6, 12 and 9. Every number of words from 0 to 10 can still be made. Five words go on each line, width 14.

**Why this example?** It shows that the last bundle holds what is left over and must not be dropped.

### Brute force

Try all 2^n splits. Even a bitset shift for every single word needs about 10^5 passes over a million bits.

### Optimal

The wider line is total minus the best sum not above half, minus 1. Different sizes add up to at most about 2·10^6, so there are only about 2000 of them. A size seen c times becomes bundles 1, 2, 4, ... and the rest. That leaves a few thousand shift-and-OR steps.

## Writing The Solution

Read the input, call `narrowestBanner`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-line-banner-shortest-width-run]]

The time complexity is O(T · √T / 64), T is the total of len[i] + 1 and the extra space is O(T / 64).

Common mistake: placing the longest word first on the shorter line. It passes small cases and fails on 5, 5, 3, 3, 3.

**A small total means few different values, so bundle the repeats.**
