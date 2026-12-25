## Problem

**Cover every letter of the headline with as few palindromic blocks of at most `w` letters as possible.**

```text
Input   Output
abcbc   3
3
```

With `w = 3` the headline `abcbc` has no single block over `ab`, so `a` needs its own stamping, and two more overlapping blocks finish `bcbc`.

## Understand The Problem

- A stamp is a palindrome that really occurs in the headline.
- Overlaps are free, so only coverage counts.
- A single letter is always allowed.

> **Note:** Because overlaps are free, this is covering, not cutting the string into parts.

## Coming Up With The Solution

### Example 1: overlap against cutting

Take `ababa` with `w = 3`. The stamps `aba` over letters 1-3 and `aba` over letters 3-5 share one letter, and 2 stampings are enough.

**Why this example?** It shows that the second stamp may start before the first unprinted letter.

### Brute force

List all palindromic blocks and fill a table of fewest stamps for every prefix, far above quadratic time.

### Optimal

From one centre, a narrower palindrome starts later and ends earlier than a wider one, so only the widest allowed one is useful. Find the longest palindrome of every centre by reusing mirrored radii, then cut it from both ends to at most `w`, which keeps the parity. Note for every start the farthest end. Scan left to right keeping the farthest end seen; whenever the scan reaches the printed border, use one stamp and move the border there.

## Writing The Solution

Read the input, call `fewestStamps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-mirror-stamps-for-headl-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: cutting a long palindrome to exactly `w` letters, which may not be a palindrome of that centre.

**Turn palindromes into intervals, then cover greedily.**
