## Problem

**Split the parcels into the fewest trips so that no trip is too heavy and no bad pair shares a trip.**

```text
Input    Output
3 10 1   2
4 3 5
1 2
```

Parcels 1 and 2 cannot share, so one trip is not enough, and 1 with 3 and then 2 gives 2 trips.

## Understand The Problem

- A trip is any group of parcels within `W` and free of bad pairs.
- Each parcel goes in exactly one trip.
- A bad pair may appear twice in the list.

> **Note:** The weights of several parcels can add past 2^31.

## Coming Up With The Solution

### Example 1: where a greedy choice loses

Take `W` = 10 and weights 6, 5, 3, 2, 2, 2. Heaviest first puts 6 with 3, then 5 with 2 and 2, then the last 2 alone: 3 trips. But 6 + 2 + 2 = 10 and 5 + 3 + 2 = 10 need only 2 trips. The greedy choice gave the 3 to the 6 and left no good place for the last 2.

**Why this example?** It shows that a neat looking greedy choice has to be proved, and a full search over sets is the safe way for small `n`.

### Brute force

Place parcels one at a time in every old trip or a new one. For 14 parcels there are about 190 million splits.

### Optimal

The small `n` points to sets of parcels written as bits. First mark every set as allowed: its weight is within `W` and it has no bad pair. Then let `best[mask]` be the fewest trips for the set `mask`. The lowest parcel in the set must travel in some trip, so try every allowed group inside `mask` that holds it, and add 1 to the answer for the parcels left over. Fixing the lowest parcel avoids trying the same split again in another order. All sets together cost about 3^n / 2 steps.

## Writing The Solution

Read the input, call `fewestTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:parcel-trips-quarrelling-boxes-run]]

The time complexity is O(3^n) and the extra space is O(2^n).

Common mistake: filling trips greedily, heaviest first, which is not always the best.

**A tiny `n` with groups that have rules is a sign to work on subsets.**
