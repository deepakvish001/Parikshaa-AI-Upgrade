## Problem

**Pick the next word from the scores with the given temperature, the given cut and one given draw.**

```text
Input       Output
2           3 0.731059
4 2 1 0.5   3 1.000000
2 1 0 3
4 2 0 0.5
2 1 0 3
```

Only words 0 and 3 survive the cut. With scores 2 and 3 their chances are 0.268941 and 0.731059, and the draw 0.5 is passed at word 3.

## Understand The Problem

- The chances are made after the cut, so the kept ones add up to 1.
- The walk follows the word numbers and not the size of the chances.
- Temperature 0 is a rule of its own; dividing by it is not possible.

> **Note:** A low temperature makes the best word win almost always, a high one makes the kept words nearly equal.

## Coming Up With The Solution

### Example 1: three words

Scores 0, 2, 1 with `k = 2`, temperature 1 and draw 0.8. Words 1 and 2 stay. Taking away the largest gives 0 and -1, so the weights are 1 and 0.367879 and the chances 0.731059 and 0.268941. The running sums are 0.731059 and 1. The draw 0.8 is passed at word 2.

**Why this example?** The less likely word wins here, which shows that the draw decides and not the largest chance.

### Brute force

Sort pairs of score and number, then add one chance at a time in a loop. It gives the same answer, but a Python loop over 50,000 words for every single word written is slow.

### Optimal

Think of a strip from 0 to 1, cut into pieces as wide as the chances. The draw lands in one piece. So: a stable sort on falling score keeps the right words at the cut, sorting the kept numbers brings the order back, and taking the largest score away keeps every exponent at 0 or below. The running sums are the right ends of the pieces, and a binary search finds the first end above `u`.

## Writing The Solution

Read the input, call `next_word`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Calling `exp` on a score of 1000. It becomes infinity, infinity over infinity is `nan`, and no comparison with `nan` is ever true.

**Cut, shift, exp, divide, then let the draw fall on the strip.**
