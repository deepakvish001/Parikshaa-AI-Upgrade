## Problem

**How do you add a wrapping charge to a bill without writing the bill's rule again?**

```text
Input       Output
2           3x20 = 60
1 20 3      2x50 gift = 115
2 50 2 15   175
```

The plain line is 3 pieces at 20, so 60. The gift line is 2 pieces at 50, so 100, and the wrap adds 15. Together they are 175.

## Understand The Problem

- `price` and `qty` are private in `Bill`, so only `Bill` can use them.
- The wrap is added once a bill, never once a piece.

> **Note:** the free piece rule is inside the parent's `total()`, so the child must ask the parent.

## Coming Up With The Solution

### Example 1: twelve candles as a gift

Take price 10, quantity 12 and wrap 4. The constructor sends 10 and 12 to `Bill` and keeps 4. `total()` asks the parent first: 12 pieces give 1 free, so 11 times 10 is 110. The child adds 4 and returns 114. The summary is `12x10` from the parent and then ` gift`.

**Why this example?** it shows the parent's rule surviving inside the child's answer.

### Brute force

Give the child its own price and quantity and copy the formula. It prints the right answer today, but when the shop changes the free piece rule you have two places to fix, and the copy is easy to forget.

### Optimal

A child builds its parent part first, with `super(price, qty)` as the first line of its constructor. In each overriding method, `super.total()` or `super.summary()` runs the parent's version, and the child adds only what is different. The driver holds the bill as `Bill`, and Java still runs the child's method for a gift bill.

## Writing The Solution

Make one `GiftBill`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: passing nothing useful to `super(...)`, or working out the total again in the child and losing the free pieces.

**Let the parent do its own job and add only your part.**
