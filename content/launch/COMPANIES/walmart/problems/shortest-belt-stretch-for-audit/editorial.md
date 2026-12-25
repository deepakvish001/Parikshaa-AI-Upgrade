## Problem

**Find the shortest stretch of the belt in which at least k products appear m times or more.**

```text
Input         Output
6 2 2         4 2
5 4 7 4 7 9
```

Positions 2 to 5 read 4 7 4 7. Both products appear twice there, and no shorter stretch manages that.

## Understand The Problem

- `code[i]` is the product of the parcel at position `i`.
- A product helps only after it has `m` parcels inside the stretch.
- More than `m` parcels of one product still count as one product.

> **Note:** A longer stretch never loses a checkable product, so a window with two moving ends works.

## Coming Up With The Solution

### Example 1: one busy product

Take `k = 2`, `m = 2` and the belt 1 1 1 1 2 3 2. Product 1 alone is one checkable product. The second appears when the right end reaches the last parcel, giving two parcels of product 2. Then the left end drops 1s while two of them remain, and the stretch 1 1 2 3 2 has length 5.

**Why this example?** Product 1 has four parcels, yet it still counts once. It also shows why several parcels may leave in a row.

### Brute force

Try every start and every length and count again. With 100000 parcels this is far too slow.

### Optimal

Keep how many parcels of each product are inside the window, and `ready`, the number of products at `m` or more. Raise `ready` when a count becomes exactly `m`. While `ready` is at least `k`, the window is good: save it if it is strictly shorter than the best, then remove the leftmost parcel and lower `ready` if that product was exactly at `m`. Each parcel enters once and leaves once.

## Writing The Solution

Read the input, call `auditStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shortest-belt-stretch-for-audi-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Raising `ready` on every parcel at or above `m`, which counts one product several times.

**Change the counter only at the moment a count crosses the line.**
