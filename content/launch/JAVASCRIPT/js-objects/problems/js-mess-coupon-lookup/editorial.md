## Problem

**How do you read a nested value safely and tell a real `0` apart from nothing?**

```text
Input       Output
3 3         5
11 5        no record
12 nomess   0
13 0
11
12
13
```

Roll 11 has a full record, so 5 is printed. Roll 12 has no `mess`, so there is no record. Roll 13 has coupons equal to 0, which is a real value and is printed as 0.

## Understand The Problem

- The roll number, `mess` and `coupons` can each be missing on their own.
- Zero coupons is a normal answer, not a missing one.

> **Note:** both `?.` and `??` react only to `null` and `undefined` in the way we need here.

## Coming Up With The Solution

### Example 1: a book with two students

Take a book where roll 3 is `{ mess: {} }` and roll 4 is `{ mess: { coupons: 0 } }`. For roll 3, `book[3]?.mess?.coupons` reaches `mess`, finds no `coupons` and gives `undefined`, so `??` returns `"no record"`. For roll 4 the chain gives `0`, and `??` leaves it alone. For roll 9, `book[9]` is already `undefined`, and the chain stops there.

**Why this example?** it shows a missing part at two depths and a zero that must survive.

### Brute force

Write three checks: is there a record, does it have `mess`, does `mess` have `coupons`. It is correct, but it is long, and forgetting one check crashes the program or prints `undefined`.

### Optimal

`?.` stops and gives `undefined` as soon as the thing on its left is `null` or `undefined`. So one expression walks all the levels. Then `??` returns its right side only when the left side is `null` or `undefined`, which is exactly the missing case.

## Writing The Solution

Read the input, call `couponsLeft`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per lookup and the extra space is O(1).

Common mistake: writing `|| "no record"`, which also throws away `0`, because `0` counts as false.

**Use `?.` to reach and `??` to fill, and let zero be a number.**
