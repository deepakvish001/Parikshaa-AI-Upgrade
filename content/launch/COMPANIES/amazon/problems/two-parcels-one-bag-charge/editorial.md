## Problem

**Put parcels into bags of one or two so that the sum of the heavier weights is as small as possible.**

```text
Input       Output
5 10        13
6 2 5 4 3
```

With limit 10, parcel 4 rides free with 5, and 3 rides free with 6. You pay 6, 5 and 2, which is 13.

## Understand The Problem

- A bag holds at most two parcels, within `limit`.
- Only the heaviest parcel of a bag is paid.
- The number of bags does not matter.

> **Note:** Total charge = sum of all weights minus the weights of the free parcels.

## Coming Up With The Solution

### Example 1: limit 10, weights 7, 4, 3, 1

7 waits and is paid. 4 cannot join 7, so it waits and is paid. 3 fits with the lightest lonely one, 4, so it is free. 1 fits with 7, so it is free. You pay 11.

**Why this example?** Pairing the heaviest 7 with the lightest 1 first would still work here, but in other inputs it wastes the free seat on a light parcel.

### Brute force

Try every split into bags of one or two. The number of ways grows faster than 2^n, so it is hopeless for 100000 parcels.

### Optimal

We want the free parcels to be heavy, so decide from heavy to light. A lonely parcel that fits with the current one will fit with every later, lighter one, so giving the seat to the current, heavier parcel never loses. Keep lonely parcels on a stack; the top is the lightest, so only the top needs a check. Pair and pop, or push and pay.

## Writing The Solution

Read the input, call `minBagCharge`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-parcels-one-bag-charge-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: copying the fewest-bags trick of heaviest with lightest. It answers another question.

**When you pay only the bigger item, make the free items as big as you can.**
