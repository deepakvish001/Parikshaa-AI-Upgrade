## Problem

**Count the words that are missing from the tape although both of their one-shorter ends are on it, and add their lengths.**

```text
Input   Output
abaa    4 11
```

`bb`, `aab`, `bab` and `aaa` are the only ones, with total length 11.

## Understand The Problem

- A tell-tale word is `a + u + b`, with letters `a` and `b` and a middle `u` that may be empty.
- `a + u` and `u + b` must be on the tape, `a + u + b` must not.
- Each different word counts once.

> **Note:** The total length can pass 2·10^9, so use 64-bit numbers.

## Coming Up With The Solution

### Example 1: a tiny tape

Take `aba`. The letters are `a` and `b`. With an empty middle, `aa` and `bb` are missing. With middle `a`, the left letter is `b` and the right letter is `b`, and `bab` is missing. With middle `b`, `aba` is on the tape. So there are 3 words of total length 7.

**Why this example?** The middle `a` has only one next letter, but it also ends the tape, and that still creates a word.

### Brute force

Try every block of the tape as the middle with 26 letters on each side. There are billions of blocks.

### Optimal

A middle `u` can give a word only if `a + u` is on the tape without being followed by `b`. So `u` must go on in at least two ways: two letters, or one letter and the end of the tape. These middles are exactly the LCP intervals of the suffix array. For each interval keep a 26-bit mask of the letters that stand before it. A child `u + b` has its own mask. The child gives `bits(full) - bits(child)` words, each of length `|u| + 2`. A stack over the LCP array visits every interval once. For the empty middle, `full` is every letter on the tape.

## Writing The Solution

Read the input, call `tellTaleWords`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:morse-clerk-tell-tale-slips-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: keeping only middles with two different next letters. The end of the tape is a third kind of way out.

**Missing words with present ends live on the branching points of the suffixes.**
