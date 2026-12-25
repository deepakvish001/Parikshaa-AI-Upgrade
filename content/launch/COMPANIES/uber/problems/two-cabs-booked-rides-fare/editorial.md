## Problem

**Share the booked rides between two cabs, keeping every pickup on time, to earn the most.**

```text
Input             Output
3                 120
0 0 0 9
0 1 0 2 0 3 50
5 0 6 0 0 10 40
0 4 0 8 0 9 30
```

Cab 2 starts far away and reaches only ride 3 in time. Cab 1 cannot do all three, so it takes rides 1 and 2 and leaves ride 3 to cab 2, for 120.

## Understand The Problem

- Arriving at minute `L` is still allowed.
- Waiting until `E` is free, but it moves the cab's clock.
- A ride can be left out by both cabs.

> **Note:** For a fixed set and last ride, finishing earlier is never worse, so one number per state is enough.

## Coming Up With The Solution

### Example 1: a greedy trap

Suppose cab 1 can earn 90 with rides A and B, or 80 with A and C, and cab 2 can only do B for 40. Giving cab 1 the 90 leaves cab 2 nothing, total 90. Giving cab 1 the 80 and cab 2 ride B gives 120.

**Why this example?** It shows why the two cabs must be chosen together.

### Brute force

Try every order for cab 1 and every order of the rest for cab 2. With 14 rides and loose windows this is more than a hundred billion.

### Optimal

For each cab, keep the earliest finishing time for (set of rides, last ride) and extend it by every ride it can still reach. A set is possible if some last ride is possible. Then replace the second cab's values by the maximum over all subsets, one bit at a time, and add the first cab's value of a set to the second's value of its complement.

## Writing The Solution

Read the input, call `twoCabFare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-cabs-booked-rides-fare-run]]

The time complexity is O(2^n · n²) and the extra space is O(2^n · n).

Common mistake: choosing the first cab's best set on its own and only then the second.

**For two workers, a subset maximum joins two single-worker answers cheaply.**
