## Problem

**Push each print's noise guess away from its starting answer and past the answer with words, then bring part of the spread back.**

```text
Input        Output
1            2.666667 -1.333333
2 1 2 0.50   3.000000 -1.000000
1 3.00
2.00 0.00
1.00 1.00
5.00 5.00
0 7.00
1.00 2.00
3.00 -1.00
0.00 0.00
```

The push gives (4, -2) with spread 3 while the answer with words has spread 1; half of the scaled and half of the unscaled answer is (2.666667, -1.333333).

## Understand The Problem

- The strength is one number a print, not one for the batch.
- Avoided words replace the empty start; they are not a third push.
- A print without words skips the push and the scaling.

> **Note:** Strength 1 gives the answer with words itself. Below 1 is a blend, above 1 goes past it.

## Coming Up With The Solution

### Example 1: one print of two pixels

words (3, 1), empty (2, 2), strength 2, mix 1. The push is (2, 2) + 2 * (1, -1) = (4, 0). Its spread is 2 and that of words is 1, so the result is (2, 0).

**Why this example?** It shows that the scaling moves the mean as well: the mean 2 becomes 1.

### Brute force

Walk through every number of every print. That is right, but slow in Python when the batch is large.

### Optimal

Give `mode` and `strength` the shape (N, 1, 1). A mask picks the start, one line pushes all prints. Take the spread over channels and pixels together, keep the axes, and guard the flat rows before dividing. Lay the wordless prints over the result at the end.

## Writing The Solution

Read the input, call `push_to_words`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N C P) and the extra space is O(N C P).

Common mistake: Taking the spread of each channel by itself. Then every colour has its own ratio, and the colours of the print shift.

**Start, push, one ratio a picture; and leave the wordless rows alone.**
