## Problem

**Find the shortest block that, repeated at least twice, builds the whole string.**

```text
Input       Output
abcabcabc   abc
```

The block abc written three times gives abcabcabc. Blocks of length 1 and 2 do not fit, so the answer is abc.

## Understand The Problem

- The block must be used at least 2 times, so it is never the whole garland.
- The length of the block must divide the length of the garland.
- A single flower always gives NONE.

> **Note:** A block is always the start of the garland, so only its length needs to be found.

## Coming Up With The Solution

### Example 1: a border that fails to divide

Take abababa, 7 letters. The longest proper start that is also an end is ababa, of length 5, so the smallest shift is 2. But 7 does not divide by 2, so the answer is NONE.

**Why this example?** The shift looks perfect until you check the length. This is the most common slip in this problem.

### Brute force

Try each length that divides n, repeat the first letters that many times and compare. It is short and fairly fast, but the idea below does it in one pass.

### Optimal

The prefix function `pi[i]` is the length of the longest proper start of the first `i+1` letters that is also their end. When the string is a block repeated, the last value is n minus the block length. So set `p = n - pi[n-1]`. If `p` is smaller than `n` and divides it, the first `p` letters are the block; otherwise no block exists. Build `pi` by trying to extend the earlier border and falling back to shorter borders on a mismatch. An interviewer may ask next for the same answer using one search of the string inside a doubled copy of itself.

## Writing The Solution

Read the input, call `smallestBlock`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-smallest-repeating-gar-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: returning the block of length p without checking that p divides n.

**The smallest period is the length minus the longest border, and it counts only if it divides.**
