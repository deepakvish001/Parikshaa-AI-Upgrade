## Problem

**Count the blocks whose mirrored pairs differ at most once.**

```text
Input   Output
abcab   14
```

In `abcab` only the block of all five letters has two different pairs, so the answer is 15 - 1.

## Understand The Problem

- Pairs are counted by position, so a mismatch is one pair, not one letter.
- The middle letter of an odd block is free.
- The answer can reach about 5 billion.

> **Note:** For one centre, the good blocks are exactly the first few sizes, with no holes.

## Coming Up With The Solution

### Example 1: a single odd letter

For the centre at `c` in `abcxa`, the radius step gives `c` alone. The pair `b`-`x` differs and is skipped, giving `bcx`. Then `a` equals `a`, giving `abcxa`. So this centre adds 3.

**Why this example?** It shows the two matching stretches around one bad pair.

### Brute force

Grow pair by pair from every centre until the second bad pair; a roll of one letter takes billions of steps.

### Optimal

The first stretch is the longest palindrome of the centre, found for all centres together by reusing mirrored radii. Then one pair differs; skip it, if both letters exist. The second stretch compares the letters to the right with the letters to the left read backwards. That is the longest common prefix of a part of `s` and a part of reversed `s`, so binary search its length with string hashes. The centre adds its palindromes, plus one for the bad pair, plus that length.

## Writing The Solution

Read the input, call `almostLucky`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:almost-mirror-blocks-on-lotter-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting that both sides move past the bad pair before the second comparison.

**One allowed error means two exact stretches.**
