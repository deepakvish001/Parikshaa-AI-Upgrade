## Problem

**Choose bookings that can be done one after another and pay the most.**

```text
Input          Output
4              160
0 0 5 4 50
6 9 10 9 100
10 9 12 8 60
7 3 9 5 30
```

Booking 2 then booking 3 gives 160. Booking 1 ends too far from booking 2 to be on time.

## Understand The Problem

- The empty drive costs 1 minute per kilometre.
- The driver starts anywhere, so the first booking is free to choose.
- A ride itself takes at least as long as its distance.

> **Note:** Arriving exactly at the start minute is on time.

## Coming Up With The Solution

### Example 1: a chain against one big fare

Take bookings A from mark 0 at 0 to mark 2 at 3, B from mark 3 at 5 to mark 3 at 6, and C from mark 9 at 4 to mark 9 at 8. A to B needs 1 km in 2 minutes, fine. A to C needs 7 km in 1 minute, impossible.

**Why this example?** It shows that both time and distance decide the order.

### Brute force

Sort by start and try every earlier booking for each one. That is about 300 million checks.

### Optimal

The bars split into two plain comparisons of `time − mark` and `time + mark`. So booking i can precede j when both values of its end are not larger than those of j's start. Put all starts and ends in one list, sorted by the first value, then the second, with ends first at a full tie. A start asks the Fenwick tree for the best total with second value not larger than its own. An end writes its total there.

## Writing The Solution

Read the input, call `bestEarnings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:taxi-bookings-along-the-airpor-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: checking only `s_j ≥ e_i` and forgetting the drive.

**A distance with bars often turns into two plain orders you can sweep.**
