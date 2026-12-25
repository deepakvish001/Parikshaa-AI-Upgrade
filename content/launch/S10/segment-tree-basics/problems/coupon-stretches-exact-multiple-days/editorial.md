## Problem

**Count the stretches inside a range whose total is a multiple of m, while records change.**

```text
Input     Output
4 3 5     3
2 3 4 1   2
2 1 4
1 4 5
2 1 4
```

With m = 5, the totals 5, 5 and 10 are multiples of 5. No other stretch of the four days is.

## Understand The Problem

- A type 1 event corrects one day.
- A question counts stretches that lie fully inside `l` to `r`.
- The same total in different places counts separately.

> **Note:** Running totals with equal remainders solve a fixed array, but here the range moves and values change, so we store this knowledge in blocks.

## Coming Up With The Solution

### Example 1: two halves

Take m = 4, left days 1, 3 and right days 2, 2. Left: only 1+3 is exact. Right: only 2+2. Across the middle, the left suffixes are 3 (remainder 3) and 4 (remainder 0). The right prefixes are 2 and 4, remainders 2 and 0. Remainder 0 pairs with 0, which gives one stretch, the whole 8. Remainder 3 needs a prefix of remainder 1, and there is none. The total is 3.

**Why this example?** It shows all three places where a stretch can be.

### Brute force

Extend a stretch from every day of the range: about 200 million steps for one large question.

### Optimal

A stretch in a block made of two halves is in the left one, in the right one, or crosses. A crossing stretch is a suffix of the left plus a prefix of the right, so their remainders add to 0 mod m. Keep in each node its count, its total mod m, and for every remainder the number of prefixes and of suffixes. The prefixes of a joined node are the left ones, and the right ones moved by the left total. Suffixes work the same way from the other side. A question walks the covering nodes from left to right and only needs a count and the suffix table.

## Writing The Solution

Read the input, call `couponStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coupon-stretches-exact-multipl-run]]

The time complexity is O((n + q · log n) · m) and the extra space is O(n · m).

Common mistake: pairing equal remainders across the middle. Equal remainders belong to running totals from one start, not to a suffix and a prefix.

**If a pair crosses the middle, keep in each node the small summary of its ends.**
