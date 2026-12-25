## Problem

**Tear out neighbouring pairs, in any order you like, to collect as much money as possible.**

```text
Input   Output
abcd    15
3
bc 5
ad 10
cd 4
```

The strip abcd pays 15 by tearing bc first and then ad, two letters that were not neighbours at the start.

## Understand The Problem

- A pair is ordered: `ab` on the list says nothing about `ba`.
- After a tear the two sides join, so far apart coupons can become neighbours.
- Coupons may be left on the strip.

> **Note:** Which pairs are torn matters much more than the order. The torn pairs never cross each other.

## Coming Up With The Solution

### Example 1: a pair around two pairs

Take the strip `pqqrrs` where qq and rr pay 1 and ps pays 50. Tear qq, then rr, and now p and s touch. The total is 52. The inside of ps is two separate blocks side by side.

**Why this example?** It shows that the inside of a pair can be several torn blocks, not one.

### Brute force

Try every possible tear on the current strip and solve what remains. The number of different strips grows exponentially, which is hopeless for 400 coupons.

### Optimal

If coupons i and j are torn together, everything between them is torn first, among itself. So a stretch that disappears completely is either its two ends pairing around a vanishing inside, or two vanishing stretches side by side. Compute this for even lengths from short to long, and mark impossible stretches. Then go along the strip. The best money for the first j coupons either leaves coupon j, or ends with a vanished stretch from i and adds the best for the first i.

## Writing The Solution

Read the input, call `mostRupees`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canteen-coupon-strip-neighbour-run]]

The time complexity is O(n³) and the extra space is O(n²).

Common mistake: tearing a pair as soon as it shows up, which can use a letter that a richer pair needed.

**When removals close gaps, decide what a whole stretch can do before looking at the whole row.**
