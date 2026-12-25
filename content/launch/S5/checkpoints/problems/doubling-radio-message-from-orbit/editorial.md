## Problem

**Find the letter at one position of a message that doubles each round.**

```text
Input   Output
4 13    a
```

After 4 rounds the middle is 8. Position 13 is in the right half, so it is position 5 of round 3, flipped. There the middle is 4, so it is position 1 of round 2, flipped again. After two flips it is a small a.

## Understand The Problem

- The length after `k` rounds is `2^k − 1`.
- The new letter of round `k` sits exactly at position `2^(k−1)`.
- The copy keeps the order of letters and changes only the case.

> **Note:** With 26 rounds the message has about 67 million letters. You do not need any of them in memory.

## Coming Up With The Solution

### Example 1: a position in the right half

Take `k = 3` and `m = 5`. The middle is 4, so position 5 is position 1 of round 2, with one flip. In round 2 the middle is 2, so we go left to round 1. There position 1 is `a`, and one flip makes it `A`.

**Why this example?** It goes both right and left once, so the shift and the flip are both used.

### Brute force

Build the string round by round and read the letter. The string doubles each time, so memory and time grow like 2 to the power k.

### Optimal

At round `k` compare `m` with the middle. If equal, the answer is the letter of round `k`. If smaller, drop to round `k − 1` unchanged. If larger, subtract the middle, drop a round and turn the flip over.

## Writing The Solution

Read the input, call `signalLetter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:doubling-radio-message-from-or-run]]

The time complexity is O(k) and the extra space is O(k).

Common mistake: thinking that two flips still give a capital. An even number of flips changes nothing.

**To read one place of a doubling string, follow that place down instead of building the string.**
