## Problem

**Count the stretches of donors whose three group counts are in the ratio x to y to z.**

```text
Input     Output
6 1 1 1   5
OABOAB
```

With a mix of one each, a fitting stretch has length 3 or 6. All four stretches of length 3 fit, and so does the whole queue.

## Understand The Problem

- The mix is a ratio, so 2 : 4 : 6 is met by 1, 2 and 3 donors.
- A part of 0 means that group must not appear.
- The answer can be near 20 billion, so it needs 64 bits.

> **Note:** No t is needed in the code: cross multiplying removes it.

## Coming Up With The Solution

### Example 1: a zero part

Take the mix 0 : 1 : 1 and the queue A, B, O, B, A. O may not appear, so look on each side of it. In A B the pair fits. In B A it fits too. No longer stretch avoids the O and stays balanced, so the answer is 2.

**Why this example?** It shows that a zero part cuts the queue, and that comparing with group O alone would tell nothing about A and B.

### Brute force

Trying every start and end costs about 20 billion checks at 200000 donors.

### Optimal

Choose a group `r` whose part is not 0. A stretch has the mix when, for both other groups `g`, its counts satisfy `c_g · w_r = c_r · w_g`. A stretch is one prefix minus an earlier one, so `c_g · w_r - c_r · w_g` must be equal on both prefixes. A non-empty stretch that satisfies both has some donor of group r, so t is positive. Store the pair for every prefix, including the empty one, in a map and add how often it was seen before.

## Writing The Solution

Read the input, call `wantedStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:donor-queue-stretches-with-wan-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: dividing by x or using group O as the base, which breaks when that part is 0.

**Turn a ratio into differences that add up along the prefix, then count equal keys.**
