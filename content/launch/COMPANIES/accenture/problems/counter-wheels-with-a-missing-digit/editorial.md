## Problem

**Find the k-th positive number whose base b form does not use the digit d.**

```text
Input     Output
5 2 100   1310
```

Only the four digits 0, 1, 3 and 4 work, so the tokens are counted in base 4. 100 is 1210 in base 4, and renaming its digits gives 1310.

## Understand The Problem

- `b` is the base of the machine and `d` the broken digit.
- `k` counts tokens starting from 1.
- The answer is printed in base `b`, so it can be a long string.

> **Note:** The broken digit 0 is a different case, because no symbol is left for zero.

## Coming Up With The Solution

### Example 1: zero is the broken digit

Take b = 4, d = 0 and k = 7. The digits are 1, 2, 3. Subtract 1 from 7 to get 6: the remainder by 3 is 0, so the digit is 1, and k becomes 2. Subtract 1 to get 1: the digit is 2, and k becomes 0. Read backwards: 21. Indeed the tokens are 1, 2, 3, 11, 12, 13, 21.

**Why this example?** It shows the step that plain conversion misses: one is taken away at every digit.

### Brute force

Count from 1 and skip each number that has the digit d. For k near 10^12 this needs more than a thousand billion steps.

### Optimal

With b - 1 working digits, the tokens in order are exactly the numbers written with b - 1 symbols. If 0 works, convert k to base b - 1 and map each value x to the x-th working digit. If 0 is broken, symbols stand for 1 to b - 1, so subtract 1 before each remainder.

## Writing The Solution

Read the input, call `tokenNumber`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:counter-wheels-with-a-missing-run]]

The time complexity is O(log k) and the extra space is O(log k).

Common mistake: using ordinary base conversion when d is 0, or subtracting 1 only once.

**Fewer digits means a smaller base; a missing zero means subtract one each time.**
