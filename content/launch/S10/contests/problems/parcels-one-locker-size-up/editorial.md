## Problem

**Find the most parcels that fit when each may use its own locker size or one size bigger.**

```text
Input     Output
4         6
3 2 0 4
1 3 2 1
```

Size 1 stores one parcel. The other two of size 1 must use size 2, which also stores one of its own. The remaining size 2 parcel goes to size 3, and size 4 stores one. The total is 6.

## Understand The Problem

- A locker of size `i` can serve only parcels of sizes `i - 1` and `i`.
- A parcel that is not placed by the lockers one size up is left out for good.
- Counts go up to 10^9 and there are many sizes, so the total needs 64 bits.

> **Note:** You cannot place parcels one by one; only the counts matter.

## Coming Up With The Solution

### Example 1: two full sizes

Take 2 sizes with one parcel each and one locker each. If size 2 lockers took the size 2 parcel while the size 1 locker stayed for size 1, both fit. Now take parcels 2 and 1, lockers 1 and 1: size 1 stores one, size 2 takes the waiting size 1 parcel first, and the size 2 parcel is left. Either way 2 are stored.

**Why this example?** It shows that swapping which parcel stays out never loses anything, while the order of filling keeps the right one waiting.

### Brute force

Pick the set of parcel sizes that are limited by their lockers, count all parcels of the other sizes, and take the smallest such bound. This is 2^k sets.

### Optimal

At size `i` the waiting parcels of size `i - 1` have no other chance, but parcels of size `i` can still go up. So place the waiting ones first. Then place own parcels into the free lockers. Those that do not fit become the waiting parcels for the next size. Waiting parcels that did not fit are dropped. One pass over the sizes is enough.

## Writing The Solution

Read the input, call `maxStored`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:parcels-one-locker-size-up-run]]

The time complexity is O(k) and the extra space is O(1) extra.

Common mistake: filling each size with its own parcels first, which throws away parcels that had only one chance.

**Serve first whoever has no second chance.**
