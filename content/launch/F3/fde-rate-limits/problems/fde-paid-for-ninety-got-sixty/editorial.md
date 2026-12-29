## Problem

**Find where the tokens are lost, and keep the level without any rounding.**

```text
Input
1
{"size": 5, "per_minute": 60, "asks": [[0, 5], [0, 1], [1, 1], [3, 3], [4, 3]]}

Output
{"answers": [true, false, true, false, true], "sent": 9}
```

With 60 a minute no part of a token ever arises, so the old program passes. That is why the colleague's test told nothing.

## Understand The Problem

- The old program rounds down at **each** ask and then moves its clock on. The rounded part is gone for good.
- At 90 a minute, asked each second, it gets 1 instead of 1.5: 60 a minute, just as the officer wrote.
- Parts of a token are lost only when the bucket is full.

> **Note:** When a customer says "too little" and your own test says "right", compare **how often** each of you asks.

## Coming Up With The Solution

### Example 1: 20 tokens a minute, asked every second

Each second brings a third of a token. The old program rounds it down to 0 every time, and after the first full bucket nothing goes out at all. By the contract, a text goes at seconds 3, 6 and 9.

**Why this example?** The slower the rate, the worse the mistake.

### Brute force

Let every second pass by itself and add the exact fraction. This is right, but a silent night has thirty thousand seconds.

### Optimal

Count in sixtieths of a token. Each second then adds `per_minute` of them, a whole number, the top is `60 * size`, and `n` texts cost `60 * n`. No rounding is left, and each ask costs the same few steps.

## Writing The Solution

Make one `Bucket`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per ask and the extra space is O(1).

Common mistake: Repairing it with floats. Ten times 0.1 gives 0.9999999999999999, and the tenth second refuses a text that was paid for.

**Never round a running total; choose a unit that needs no rounding.**
