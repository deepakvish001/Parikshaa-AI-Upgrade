## Problem

**Add the fence length of every different rectangle with whole sides and area n.**

```text
Input   Output
30      144
```

Area 30 gives four fields: 1×30, 2×15, 3×10 and 5×6. Their fences are 62, 34, 26 and 22, and these add to 144.

## Understand The Problem

- The sides of a field are two numbers whose product is `n`.
- A field and the same field turned around count once.
- A square field, such as 6×6, is one field with two equal sides.

> **Note:** The total can be larger than 2^31, so keep it in a 64-bit integer.

## Coming Up With The Solution

### Example 1: an area that is a square number

Take area 16. The fields are 1×16, 2×8 and 4×4. Their fences are 34, 20 and 16, so the total is 70. The sum of the divisors of 16 is 31, and twice that is only 62, because 4 was counted once but the square has two sides of 4.

**Why this example?** It shows the one case where the total is not simply twice the sum of the divisors.

### Brute force

Try every number from 1 to n as the short side. With n near 10^12 that is far too slow.

### Optimal

Let `a` be the shorter side and `b = n / a` the longer one. Then `a * a <= a * b = n`, so the short side is never above the square root of `n`. Each field has exactly one short side, so looping `a` while `a * a <= n` visits each field once. When `a` divides `n`, add `2 * (a + n / a)`. For a square this gives `4 * a`, which is correct.

## Writing The Solution

Read the input, call `totalFence`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-farm-plots-total-fence-run]]

The time complexity is O(sqrt n) and the extra space is O(1).

Common mistake: adding every divisor once and doubling the sum. It misses one side of the square field.

**One loop to the square root sees every divisor pair once.**
