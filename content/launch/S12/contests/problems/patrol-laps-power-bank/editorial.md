## Problem

**Find the charge after k laps of capped changes.**

```text
Input        Output
4 10 2 100   4
8 -3 4 -6
```

In the first sample the lap from 2 ends at 4, and the lap from 4 ends at 4 again, so 100 laps also end at 4.

## Understand The Problem

- The charge is cut after every stretch, not only after a lap.
- The loop is always walked in the same order.
- k can be a million million, so laps cannot be walked one by one.

> **Note:** Two charges that start a lap in some order never swap that order, and their gap never grows.

## Coming Up With The Solution

### Example 1: a positive sum with a low ceiling

Take c = 10 and the stretches 9 and -4. A lap started full goes 10, 6, so no lap ends above 6. From 0 the lap goes 9, 5, and the next goes 10, 6. The charge stays at 6 and never reaches 10.

**Why this example?** It shows that the real ceiling is not the capacity.

### Brute force

Walk all laps. With k up to 10^12 this never finishes, and waiting for the charge to stop changing can also take a billion laps.

### Optimal

A lap adds s, the sum of all changes, and is limited to the range from f(0) to f(c), the results of laps started empty and full. Walk the first lap from e. If s is positive the charge then climbs by s a lap until f(c); if negative it falls until f(0). So the answer is the first result plus (k-1)s, kept in that range.

## Writing The Solution

Read the input, call `chargeAfterLaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:patrol-laps-power-bank-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: adding k times the sum and capping once, or letting (k-1)s overflow. Compare k-1 with c divided by the size of s first.

**A chain of capped additions is itself one capped addition.**
