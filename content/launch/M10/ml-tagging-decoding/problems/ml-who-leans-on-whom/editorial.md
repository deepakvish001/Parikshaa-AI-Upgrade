## Problem

**Choose one head for every word so that the links form a tree without crossings, one word on the root, and the largest total.**

```text
Input     Output
1         22
3         2 0 2
0 4 9 5
0 0 1 0
0 6 0 7
0 2 3 0
```

Word 2 likes the root most, and both neighbours like word 2 most, so the free choices already form an allowed tree with 22.

## Understand The Problem

- `score[h, m]` is head first, word second.
- The root's link is an arc too, so no other link may pass over the root's word.
- Junk on the diagonal and in column 0 must never enter a total.

> **Note:** Without the rule against crossings the problem needs a different method. With it, spans are enough.

## Coming Up With The Solution

### Example 1: three words

Let word 1 be the top, 1 to 3 score 5, and 3 to 2 score 4. The link from 1 to 3 closes the span 1 to 3. Under it, word 2 hangs on 3 from the left. So the halves "1 alone" and "2 leaning on 3" meet between 1 and 2, and the total is 9.

**Why this example?** The inner words are split between the two ends, and that split is the cut we search for.

### Brute force

Trying all heads takes (n+1)^n choices, hopeless from about 8 words on.

### Optimal

A subtree without crossings covers an unbroken span, and its left and right sides do not disturb each other. So we handle each side alone. A link over a span is worth its score plus the best cut into two facing halves. A half is a linked span plus a finished half that goes on from its far end. Fill lengths from short to long; for one length all cuts are one NumPy table. Remember the cuts, then walk back down to read the heads.

## Writing The Solution

Read the input, call `best_tree`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: Making the root an ordinary first word. It then collects several words, and the total comes out too large.

**Split each word's helpers into left and right, and spans do the rest.**
