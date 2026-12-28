## Problem

**Write the product of a long list of factors as a number from 1 up to 10 and a power of ten.**

```text
Input                     Output
3                         3.000000 1
3                         3.000000 -2
2.0000 30.0000 0.5000     0.000000 0
2
0.5000 0.0600
3
4.0000 0.0000 1000.0000
```

The first product is 30, which is 3 times 10, so the answer is 3 and 1.

## Understand The Problem

- `m` is never below 1, also when the curd shrinks; then `e` is negative.
- One factor of 0 makes the whole answer `0.0` and `0`.
- An `m` that rounds to ten is written as 1 with the next power.

> **Note:** A float ends near ten to the power 308 and falls to 0 below about ten to the power -324. Long products of chances fail in the same way.

## Coming Up With The Solution

### Example 1: three lean days

Factors 0.5, 0.2 and 0.7. Their logarithms are -0.301, -0.699 and -0.155, together -1.155. Rounded down this is -2. The rest is 0.845, and ten to the power 0.845 is 7. So the product is 7 times ten to the power -2, which is 0.07.

**Why this example?** The sum is negative, and there rounding down is not the same as cutting off the decimals.

### Brute force

Multiply exact whole numbers and count the digits. For 100,000 days the number has hundreds of thousands of digits, so each step gets slower.

### Optimal

Multiplying numbers adds their powers of ten. So take `log10` of each factor and add. The sum stays small, a few hundred thousand at most. Its floor is `e`, and ten to what is left is `m`. The sum may end a hair below a whole number, and then `m` prints as ten: move it to 1 and raise `e`.

## Writing The Solution

Read the input, call `curd_size`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Taking the logarithm of the finished product. By then the float is already infinity or 0.

**Add the powers, and the big number is never needed.**
