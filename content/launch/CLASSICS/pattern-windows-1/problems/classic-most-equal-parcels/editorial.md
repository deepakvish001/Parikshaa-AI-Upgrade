## Problem

**Find the largest group of parcels that can be brought to one weight with at most `k` stamps.**

```text
Input        Output
5 5          3
1 8 9 10 3
```

The parcels of 8, 9 and 10 grams need 2, 1 and 0 stamps to reach 10. That is 3 stamps, within the 5 available. A fourth parcel would need far more.

## Understand The Problem

- A stamp adds 1 gram to one parcel.
- Weights can only go up, never down.
- The answer is a count of parcels, not a weight.

> **Note:** In the best plan the common weight is the weight of the heaviest parcel in the group. Going higher only wastes stamps.

## Coming Up With The Solution

### Example 1: a light target beats the heavy one

Take weights 2, 3, 3 and 20 with 2 stamps. Raising to 20 gets only the one parcel. Raising to 3 uses one stamp on the 2 and gives three parcels of 3 grams.

**Why this example?** It shows that the target need not be the heaviest parcel of all.

### Brute force

Sort, take each parcel as the target and walk down to lighter ones while the stamps last. With 100000 parcels and many stamps this is about 5 billion steps, too slow.

### Optimal

After sorting, the parcels that are cheapest to raise to a target are its closest neighbours below it. So the group is a window. Move the right end one step, add its weight to the sum, and compute the cost as `w[r] * size - sum`. While the cost is above `k`, remove the left parcel. The left end never moves back, so the whole walk is linear after sorting.

## Writing The Solution

Read the input, call `mostEqual`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-most-equal-parcels-run]]

The time complexity is O(n log n) and the extra space is O(1) beyond the sorted array.

Common mistake: using 32-bit numbers. The sum and the cost can reach about 100 billion.

**When only increases are allowed, sort and keep a window whose cost you can update in O(1).**
