## Problem

**Find the second at which an odd number of bells rings for the x-th time.**

```text
Input   Output
3 6     14
2 3 4
```

The periods are 2, 3 and 4. The lamp changes at seconds 2, 3, 9, 10, 12 and 14, so the sixth change is at 14. At 4 and 8 the bells of periods 2 and 4 cancel.

## Understand The Problem

- A second changes the lamp only when an odd number of bells ring.
- Equal bells cancel in pairs.
- The answer can be far above the 32-bit range.

> **Note:** The number of changes up to T only grows with T, so the x-th change is the smallest T with x changes.

## Coming Up With The Solution

### Example 1: two bells with periods 2 and 3

Up to T = 12, bell 2 rings 6 times and bell 3 rings 4 times. They ring together at 6 and 12. The odd seconds are 6 + 4 - 2 · 2 = 6, namely 2, 3, 4, 8, 9, 10.

**Why this example?** It shows why the shared seconds are taken away twice and not once.

### Brute force

Walk second by second. The answer can be about 10^18, which no loop can reach.

### Optimal

Keep a list of (lcm, weight). A new bell adds itself with weight 1, and every old entry gives a new entry at the lcm with weight -2 times the old one. An lcm above 8 · 10^18 never matters, so drop it. The list has at most 2^15 - 1 entries. The count up to T is the sum of weight · floor(T / lcm). Binary search T. If even the limit does not reach x, the lamp never does, which happens only when the bells cancel.

## Writing The Solution

Read the input, call `flipSecond`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:temple-lamp-flips-with-bells-run]]

The time complexity is O(2^k · log T) and the extra space is O(2^k).

Common mistake: using the weights of "at least one bell".

**Change what is counted and only the weights change.**
