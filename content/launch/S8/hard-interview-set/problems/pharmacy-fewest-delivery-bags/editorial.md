## Problem

**Put all parcels into the fewest bags without breaking the weight limit or a forbidden pair.**

```text
Input    Output
3 1 10   2
6 4 5
1 2
```

The total is 15 grams, more than 10, so one bag is not enough. Two bags work when parcel 1 is alone.

## Understand The Problem

- A pair only says the two parcels must be apart.
- The limit is on the total weight of one bag.
- Weights can add up past the 32-bit range.

> **Note:** n is at most 14, a strong sign to work with sets of parcels written as bits.

## Coming Up With The Solution

### Example 1: four parcels and one clash

Take weights 4, 4, 3, 3 with cap 7 and parcels 1 and 2 apart. Sets that fit include {1,3} and {2,4}, but not {1,2}. For the full set, the lowest parcel is 1. Choosing bag {1,3} leaves {2,4}, which is one bag, so the total is 2.

**Why this example?** It shows why we only branch on the bag of the lowest parcel.

### Brute force

Place parcels one by one into any bag or a new one. For 14 parcels there are about 190 million splits.

### Optimal

For every set s, decide whether it fits one bag: its total weight is within cap and no two clash. Build it from the set without its lowest parcel. Then best[s] is the minimum, over the fitting subsets that contain the lowest parcel of s, of 1 plus best of what remains. Fixing the lowest parcel avoids counting the same split many times. All subsets of all sets cost about 3^n.

## Writing The Solution

Read the input, call `fewestBags`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pharmacy-fewest-delivery-bags-run]]

The time complexity is O(3^n) and the extra space is O(2^n).

Common mistake: packing greedily by weight, which looks right on small tests but can use one bag too many.

**Small n and "split into groups" points to DP over sets.**
