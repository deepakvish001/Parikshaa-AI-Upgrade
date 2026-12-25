## Problem

**How do three offers share one saving rule when each works out the amount differently?**

```text
Input           Output
10 15 4 10 20   flat 5 15
2               flat 35 15
2
5
```

The snack costs 10. For 2 packets the flat offer needs 5, the others need 20, so 15 is saved. For 5 packets flat needs 35, the free offer needs 40 and bulk has not started.

## Understand The Problem

- `Offer` itself cannot be created, because it has no rule for the amount.
- Only one offer is used for an order, the cheapest one.

> **Note:** equal amounts go to the offer listed first.

## Coming Up With The Solution

### Example 1: one packet free in three

Take price 6 and `n = 2`, with 7 packets. A group has 3 packets, and 7 holds 2 full groups, so 2 are free. The conductor pays for 5 packets, which is 30. The parent's `saving` takes 42 minus 30 and gives 12, without knowing which child it is working for.

**Why this example?** it shows the group size is `n + 1`.

### Brute force

Three separate blocks in the program also give the amounts, but the saving formula is copied thrice and a fourth offer needs the program changed.

### Optimal

An abstract class fixes what every offer can do. It holds the price, leaves `name` and `payable` abstract, and writes `saving` once with a call to `payable`. Each child passes the price up with `super` and fills in the two methods. The program keeps an array of `Offer`, and each call runs the method of the real object.

## Writing The Solution

Make one `Offer`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: taking the group size as `n`, or applying the bulk discount only above `min`.

**Put the shared work in the parent and leave the missing piece abstract.**
