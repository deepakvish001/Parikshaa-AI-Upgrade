## Problem

**Count the different non-empty subsequences of the string.**

```text
Input   Output
abab    11
```

In abab there are 15 ways to choose cards but only 11 different words.

## Understand The Problem

- Cards that stay keep their order, so a word is a subsequence of `s`.
- Equal words from different cards count once.
- The answer is taken modulo `998244353`.

> **Note:** The length is up to 100000, so the count is astronomically large and no set can hold the words.

## Coming Up With The Solution

### Example 1: a repeat at the end

Read x, y, x. After x there is one word: x. After y there are three: x, y, xy. The second x makes xx, yx, xyx and x again. The word x is old, so the total is 6, not 7.

**Why this example?** It shows exactly which words come twice: those the earlier x had already made.

### Brute force

Keep a set of words and extend each one with every new letter. The set can double at each card, so about 25 letters is the limit.

### Optimal

When letter `c` arrives, the words that end in `c` are: each old word followed by `c`, and `c` alone. That is `total + 1` words. They include every word that ended in `c` before, because the old words only grew. So set `fresh = total + 1`, add `fresh - ends[c]` to `total`, and store `ends[c] = fresh`. One pass and 26 numbers are enough.

## Writing The Solution

Read the input, call `countLeftovers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-distinct-leftover-word-run]]

The time complexity is O(n) and the extra space is O(26).

Common mistake: subtracting and taking the remainder without adding the modulus, which can leave a negative number.

**To avoid double counting, let the newest copy of a letter own all words ending in it.**
