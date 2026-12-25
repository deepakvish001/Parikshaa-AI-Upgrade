## Problem

**Count the starts where the text piece differs from the word in at most one place.**

```text
Input       Output
abcabdxbd   3 1
abd
```

`abc` differs from `abd` only in the last letter, `abd` is exact and `xbd` differs only in the first. All other starts differ in two or three places.

## Understand The Problem

- The piece has exactly the length of the word; nothing is inserted or deleted.
- Zero differences also fits.
- If the word is longer than the text there is no start at all.

> **Note:** The answer is `0 -1` when nothing fits.

## Coming Up With The Solution

### Example 1: one wrong letter in the middle

Text `mangoes`, word `manfo`. At start 1 the piece is `mango`. From the front `man` matches, 3 letters. From the back `o` matches, 1 letter. 3 + 1 = 4 = 5 - 1, so it fits.

**Why this example?** It shows that the two good parts surround the one bad letter.

### Brute force

Compare the word at every start. On a text of one repeated letter this is about 10^10 steps.

### Optimal

If a piece has at most one wrong letter, then the matching run from its front and the matching run from its back together cover all letters except at most one. So a start fits exactly when front + back ≥ m - 1. The Z array of `word#text` gives for each position how many letters match the start of the word. Do the same on the reversed strings for the back. The piece that starts at `i` ends at `i + m - 1`, which is position `n - m - i` in the reversed text.

## Writing The Solution

Read the input, call `nearMatches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chat-word-with-one-typo-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: writing `>= m`, or reading the reversed array at the wrong index. Check the index with a tiny example.

**One allowed mistake means: match from the front, match from the back, and see how big the gap is.**
