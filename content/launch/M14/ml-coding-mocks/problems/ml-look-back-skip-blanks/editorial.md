## Problem

**Give each place a mix of the values of the real words up to it, with shares made from the scores.**

```text
Input     Output
1         0.000000 1.000000
3 2 1 1   7.310586 0.731059
1 0       20.000000 0.333333
1 1
0 5
1
0
0
1
0
10
1 1 1
```

Place 1 sees scores 0 and 1, so the second value, 10, gets the share 0.731059, and the output is 7.310586.

## Understand The Problem

- `real` hides a place from being looked at; it does not stop that place from looking.
- The divisor uses the key length `h`, not the length of `x`.
- An empty row is all zeros.

> **Note:** Multiplying the weights by the mask after the softmax is not enough: the shares left would no longer add up to 1.

## Coming Up With The Solution

### Example 1: a blank in the middle

Words A, blank, B with values 4, 100, 8. For B the scores are 0, 9, 0. The blank is out, so the shares are 0.5 and 0.5 and the output is 6. Its large score 9 has no say.

**Why this example?** The blank has both the largest score and the largest value, so any leak shows at once.

### Brute force

Loop over all pairs. With 1500 places and vectors of 32 numbers that is about 70 million multiplications, too slow in plain Python.

### Optimal

One matrix product gives all scores. Join the two rules into one table and put minus infinity where it says no: `exp` turns that into exactly 0. Subtract the row's largest visible score, so the largest exponent is 0 and nothing overflows. Set the shift to 0 and the sum to 1 for empty rows, then divide.

## Writing The Solution

Read the input, call `look_back`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 * (h + v)) and the extra space is O(n^2).

Common mistake: Taking the largest score before hiding. A huge hidden score then pushes all visible ones to 0, and the row divides 0 by 0.

**Hide first, shift second, divide last, and look after the row that has nothing.**
