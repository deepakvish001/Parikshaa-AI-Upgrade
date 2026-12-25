## Problem

**Find a card whose removal makes the row read the same both ways, or say that none is needed or none works.**

```text
Input          Output
abcdqxyxdcba   5
```

The first four pairs match: a with a, b with b, c with c, d with d. Then q and x differ. Dropping q leaves xyx in the middle, which is a mirror. So the answer is card 5.

## Understand The Problem

- `s` is the row of cards, and card numbers start at 1.
- `0` means no card has to go. `-1` means one removal is not enough.
- Several cards can be right, and any of them is accepted.

> **Note:** Removing a card never changes the order of the others, so the outer matching pairs stay where they are.

## Coming Up With The Solution

### Example 1: the right side is the only choice

Take `acbcac`. The first a meets the last c at once, so one of these two must go. Dropping the left a leaves cbcac, which is not a mirror. Dropping the last c leaves acbca, which is. So the answer is card 6.

**Why this example?** The second letter is c, the same as the last letter. A quick guess would drop the left card here and fail.

### Brute force

Remove every card in turn and compare the rest with its reverse. That is 100000 copies of 100000 letters, about 10 billion steps, too slow.

### Optimal

Keep `i` at the left end and `j` at the right end. While the letters match, move both inwards, because keeping a matched outer pair is never worse. If they meet, answer 0. At the first mismatch, the removed card must be `i` or `j`. Check the range `i+1..j`, then `i..j-1`. If neither is a mirror, answer -1.

## Writing The Solution

Read the input, call `cardToRemove`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mirror-banner-one-card-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: choosing a side by looking only at the next letter. Both sides may look possible, and only a full check tells them apart.

**At the first mismatch, try both sides, and try each only once.**
