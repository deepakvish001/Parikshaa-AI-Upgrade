## Problem

**Split all parcels into the fewest allowed van loads.**

```text
Input    Output
3 1 10   2
4 5 6
1 3
```

Parcels 1 and 3 must be apart, so one trip is impossible; 1 with 2 and then 3 alone uses two.

## Understand The Problem

- A trip is allowed if its weight fits and no forbidden pair is inside.
- Every parcel goes in exactly one trip.
- The order of trips does not matter.

> **Note:** With at most 14 parcels there are only 16384 sets, small enough to treat every set.

## Coming Up With The Solution

### Example 1: four parcels with one quarrel

Take cap 10, weights 6, 4, 5, 5 and a quarrel between parcels 3 and 4. Parcels 1 and 2 make 10. Parcels 3 and 4 would also make 10 but may not share. So three trips are needed: 1 with 2, then 3, then 4.

**Why this example?** The weights alone would give two trips, and the forbidden pair changes it.

### Brute force

Put parcels one by one into an old trip or a new one and try every way. The number of ways grows faster than factorial.

### Optimal

First decide for each set whether it is a legal trip, building it from the set without its lowest parcel. Then solve sets from small to large. In any plan for a set, one trip holds its lowest parcel. Try every legal trip that does, and add one to the answer for the parcels left over. Looking at all subsets of all sets costs about 3 to the power n steps.

## Writing The Solution

Read the input, call `fewestTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:post-van-trips-quarrelling-par-run]]

The time complexity is O(3^n) and the extra space is O(2^n).

Common mistake: packing greedily by weight, which fails even without forbidden pairs.

**Fix the lowest item's group, and solve what is left.**
