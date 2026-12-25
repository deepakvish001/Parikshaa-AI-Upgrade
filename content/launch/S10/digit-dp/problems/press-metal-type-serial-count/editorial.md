## Problem

**Count the numbers from 1 to N that use each digit no more often than the box allows.**

```text
Input                 Output
1010                  5
1 2 0 0 0 0 0 0 0 0
```

With one 0 and two 1s the only possible numbers up to 1010 are 1, 10, 11, 101 and 110.

## Understand The Problem

- `stock[d]` limits how often digit `d` appears in one number.
- The pieces return to the box after each number.
- Shorter numbers have no zeros in front.

> **Note:** A state with all used counts is far too big. But after the number drops below N, the past only tells us which pieces are left.

## Coming Up With The Solution

### Example 1: two kinds of pieces

Take two pieces of 1 and one piece of 2, and 3 free places. Digit 1 can fill 0, 1 or 2 places and digit 2 can fill 0 or 1. Only two 1s and one 2 fill all 3 places: choose the place for the 2 in 3 ways, so there are 3 numbers: 112, 121, 211.

**Why this example?** The free places are counted by how many go to each digit, and the order is a binomial number.

### Brute force

Try each number up to N. N has up to 40 digits, so this never finishes.

### Optimal

Count shorter numbers by their first digit, which cannot be 0. For numbers of the same length, keep the first i digits equal to N, pick a smaller digit that is still in the box, and count the remaining places. For m places, go over the digit kinds. If f[h] is the number of ways to fill h chosen places with earlier digits, then using j copies of d adds f[h − j] times C(h, j). Stop walking when the box has no piece for the next digit of N.

## Writing The Solution

Read the input, call `countSettable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:press-metal-type-serial-count-run]]

The time complexity is O(10 · L³ + 10² · L²) and the extra space is O(L²).

Common mistake: counting a shorter number with a zero in front, which adds strings that are not numbers.

**When the state is too big, count the free tail by combinations instead.**
