## Problem

**Find the earliest minute by which all pieces of all kinds can be finished.**

```text
Input    Output
2 2      6
3 2
0 2 10
0 3 11
```

At minute 6 the first tailor can make 3 pieces and the second 2. Kind 2 takes both pieces of the second tailor, and kind 1 takes the 3 of the first. At minute 5 the second tailor makes only 1 piece, so kind 2 is short.

## Understand The Problem

- A tailor's time is shared by all the kinds he knows.
- A tailor who arrives after the finishing minute makes nothing.
- A kind that nobody knows gives -1.

> **Note:** The answer can pass 32 bits.

## Coming Up With The Solution

### Example 1: a tailor who should keep free for the rare kind

Two kinds need 4 pieces each. Both tailors take 1 minute a piece; the first knows both kinds and the second only kind 1. At minute 4 the first tailor makes the 4 pieces of kind 2 and the second makes the 4 of kind 1. A tailor who had started on kind 1 would have wasted the other one.

**Why this example?** It shows that handing out pieces one at a time can block a rare kind. A flow can move pieces between tailors.

### Brute force

Try each minute in turn and test it. The answer can be about 4 · 10^10, so this never ends.

### Optimal

If all pieces fit in T minutes, they also fit in more, so binary search T. For a fixed T, tailor i can make at most (T - ready[i]) / per[i] pieces. Join the source to each tailor with that number, each tailor to the kinds he knows, and each kind to the sink with its demand. The minute works when the maximum flow equals the total demand. The upper end of the search is the time one tailor would need for everything.

## Writing The Solution

Read the input, call `earliestMinute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailors-finish-the-costume-ord-run]]

The time complexity is O(log T · max flow) and the extra space is O(k · w).

Common mistake: giving the limit of a tailor to each of his kinds. Then he works several times over.

**Guess the time, then check the sharing with a flow.**
