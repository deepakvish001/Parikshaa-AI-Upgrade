## Problem

**How do you refuse an entry that would overflow the `int` balance?**

```text
Input          Output
2147483000 3   OK 2147483600
1 600          NO 2147483600
1 700          OK 2147483400
2 -100
```

The balance starts just below the largest `int`. Adding 600 still fits. Adding 700 would not, so the answer is NO and nothing changes. Paying out 200 is fine.

## Understand The Problem

- Both the multiplication and the addition can overflow.
- A refused entry changes nothing.
- There are two ends: the largest and the smallest `int`.

> **Note:** a wrapped value looks like a normal number, so you cannot spot it afterwards by eye.

## Coming Up With The Solution

### Example 1: a huge coupon pile

Take balance -5 and 3 coupons of one billion. The product is three billion, more than the largest `int`, so `multiplyExact` throws. We return `false` and the balance stays -5. The addition is never reached.

**Why this example?** it shows that the product is checked before the sum is ever tried.

### Brute force

Do the sum in `long` and compare with `Integer.MAX_VALUE` and `Integer.MIN_VALUE`, first for the product and then for the balance. It works, but it is easy to forget one comparison.

### Optimal

`Math.multiplyExact` and `Math.addExact` do the same work as `*` and `+` but throw `ArithmeticException` when the result does not fit. Put both inside one `try` and write `box[0]` only after both succeed.

## Writing The Solution

Read the input, call `add`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: testing only for a result that became negative, or only the upper limit.

**When overflow matters, use the exact methods.**
