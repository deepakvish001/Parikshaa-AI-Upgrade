## Problem

**Find the largest digit of the number minus its smallest digit.**

```text
Input   Output
58314   7
```

The digits of 58314 are 5, 8, 3, 1 and 4. The largest is 8 and the smallest is 1, so the gap is 7.

## Understand The Problem

- `n` is the bill number.
- The order of the digits does not matter, only which digits appear.
- A number with equal digits has gap 0.

> **Note:** Zero is a digit too, so it can be the smallest one.

## Coming Up With The Solution

### Example 1: a bill from the toy counter

Take the number 9204. The last digit is 4, so largest 4 and smallest 4. Then 0, so smallest becomes 0. Then 2, which changes nothing. Then 9, so largest becomes 9. The gap is 9.

**Why this example?** The smallest digit is a zero in the middle, which is easy to miss.

### Brute force

Change the number to text and sort its characters. The first is the smallest digit and the last is the largest. It works, but it needs extra space for the text.

### Optimal

Keep `big` at 0 and `small` at 9 at the start, so any digit will replace them as needed. While the number is above 0, read its last digit with `% 10`, compare it with both, and then drop it with `// 10`. When the loop ends, print `big - small`.

## Writing The Solution

Read the input, call `digitGap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shop-bill-biggest-minus-smalle-run]]

The time complexity is O(d), d is the number of digits and the extra space is O(1).

Common mistake: starting `small` at 0. No digit is smaller than 0, so it stays there and the answer is just the largest digit.

**Start the smallest very high and the largest very low.**
