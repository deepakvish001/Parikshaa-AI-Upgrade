## Problem

**For each parcel find the first weight from w upwards whose base 3 digits -1, 0, 1 use no lost position.**

```text
Input   Output
1 2     3
0       12
2 10
```

With 1 lost, only multiples of 3 can be weighed. So 2 goes up to 3, and 10 goes up to 12.

## Understand The Problem

- A digit 1 means the weight is on the right pan, -1 on the left pan, 0 on the shelf.
- A lost exponent means that digit must be 0.
- `w` is up to 10^15, so about 33 digits.

> **Note:** With digits -1, 0, 1 every whole number has one form.

## Coming Up With The Solution

### Example 1: two lost weights and a carry

Lose 3 and 9 and take w = 2 = 3 - 1. Position 1 is bad and its digit is 1, so we must go higher. Position 2 is lost, so raise position 3, the weight 27. Set free position 0 to -1. The answer is 26.

**Why this example?** It shows the jump over a lost weight and why the lower digits become -1.

### Brute force

Test w, w+1, w+2 one by one. When the large weights are lost, the next good value can be about 10^14 away.

### Optimal

Find the highest lost position i with a non-zero digit. Digits above i already are fine. If the digit at i is -1, raising it to 0 keeps everything above and is the smallest possible change. If it is 1, it can only reach 0 by raising a higher position: take the lowest p above i that is not lost and whose digit is below 1, and add 1. Choosing a lower p gives a smaller x, because higher digits stay equal. Below p, set every free digit to -1 and every lost one to 0. All lower digits together are smaller than 3^p, so x is still at least w.

## Writing The Solution

Read the input, call `nextWeights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-balance-with-lost-weight-run]]

The time complexity is O(t · log w) and the extra space is O(log w).

Common mistake: Setting the lower digits to 0 after raising p. It gives a valid weight, but not the smallest one.

**To find the next valid number, raise one digit as low as possible and make everything below it minimal.**
