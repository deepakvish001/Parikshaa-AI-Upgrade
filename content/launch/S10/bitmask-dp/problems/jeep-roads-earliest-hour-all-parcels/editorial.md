## Problem

**Find the first hour by which every parcel can be given to an allowed jeep and delivered.**

```text
Input     Output
4 2       6
2 0
3 1
1 1 3 2
```

At hour 5 the two jeeps can make 2 and 1 trips, not enough for 4 parcels. At hour 6 they make 3 and 1, and the parcels fit.

## Understand The Problem

- `p[i]` is a set of jeeps written as a number.
- A jeep only makes whole trips, so round down.
- With `p[i] = 0` the parcel can never leave.

> **Note:** The hours can pass 10^14, so use 64-bit numbers.

## Coming Up With The Solution

### Example 1: three jeeps, one crowded pair

Say each of 3 jeeps can make 2 trips by hour T. Five parcels allow only jeeps 1 and 2, and one parcel allows only jeep 3. There are 6 parcels and 6 trips, and no single parcel group of one jeep is too big. But jeeps 1 and 2 offer 4 trips for 5 parcels, so T is too small.

**Why this example?** Checking single jeeps and the total is not enough. A group in the middle can block the plan.

### Brute force

Try every jeep for every parcel. With 100000 parcels and 16 jeeps that cannot run at all.

### Optimal

For a fixed hour T, jeep j can make max(0, T - a[j]) // s[j] trips. Hall's theorem says all parcels can be placed exactly when, for every group G of jeeps, the parcels that can only use jeeps of G are no more than the trips of G. Count those parcels once: start with the number of parcels of each mask and add over submasks, bit by bit. Then binary search T and build the trips of all 2^m groups in one pass.

## Writing The Solution

Read the input, call `earliestHour`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jeep-roads-earliest-hour-all-p-run]]

The time complexity is O(n + m · 2^m + 2^m · log T) and the extra space is O(2^m).

Common mistake: giving each parcel to the jeep that finishes it soonest. A choice made early can block a fussy parcel later.

**Many parcels but few jeeps: do not place parcels, check every group of jeeps.**
