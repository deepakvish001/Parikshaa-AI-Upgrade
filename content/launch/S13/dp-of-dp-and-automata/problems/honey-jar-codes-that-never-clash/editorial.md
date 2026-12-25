## Problem

**Find the `q`-th smallest `x` whose digits all differ from the digits of `p · x` in the same places.**

```text
Input   Output
2 12    13
```

1 to 9 are good, 10 is not, and 11, 12, 13 are. So the 12th is 13.

## Understand The Problem

- The extra front digits of the seal are not compared.
- The digit 0 is fine when a carry changes it in the seal.

> **Note:** If `p` ends with 1, the units digits are always equal.

## Coming Up With The Solution

### Example 1: `p = 6`, the tens digit 1

The tens digit of the seal is the last digit of `6 + c`, where `c` is the carry from the units. It clashes when `c = 5`, but the units send up at most 5: `6 · 9 = 54`. So 19 is bad, although 9 alone is good.

**Why this example?** It shows that a lower digit can spoil a place in front of it.

### Brute force

The answer can have 17 digits, so walking over all codes never ends.

### Optimal

From below, a part of `L` digits matters only through its carry, so count the parts for each carry. From the front, keep for each carry whether all fixed digits stay clash-free when it comes in. A new digit `d` accepts `c` if `(p·d + c) mod 10` is not `d` and the old set accepts `(p·d + c) / 10`. The size of a branch is the sum of the counts of accepted carries.

## Writing The Solution

Read the input, call `kthCode`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:honey-jar-codes-that-never-cla-run]]

The time complexity is O(D^2 · p), D = 10 is the number of digits, times the length of the code and the extra space is O(p · length).

Common mistake: testing the carry only at the newest digit.

**Count from one side, and carry a set of allowed states from the other.**
