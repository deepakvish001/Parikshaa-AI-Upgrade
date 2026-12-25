## Problem

**How do you add Indian commas to amounts after `Rs ` and touch no other number?**

```text
Input                                  Output
2                                      Train 12951 earned Rs 1,23,45,678 today
Train 12951 earned Rs 12345678 today   Rs 500 and Rs 1,000.2500
Rs 500 and Rs 1000.2500
```

The train number has no `Rs ` before it, so it is not an amount. The long amount gets one group of three at the end and groups of two before it. In the second line only the part before the point is an amount.

## Understand The Problem

- The marker is exactly `Rs ` with one space.
- Amounts stay text; no conversion to a number.

> **Note:** up to 30 digits is far more than a `Number` keeps exactly.

## Coming Up With The Solution

### Example 1: seven digits

Take `4567890`. A comma goes where the digits to the right are some pairs followed by three. After `45` the rest is `67890`, one pair and three, so a comma goes there. After `4567` the rest is `890`, three, so a comma goes there. The result is `45,67,890`.

**Why this example?** seven digits show both kinds of group.

### Brute force

Take the last three digits, then cut two at a time from what remains, and join with commas. It is correct and short, but the joining needs care.

### Optimal

The lookbehind `(?<=Rs )` chooses digit runs that follow the marker without including the marker in the match. For each run, a second `replace` uses `(?=(?:\d\d)*\d{3}$)`: it matches an empty position when the rest of the run is pairs plus three. `\B` refuses the position before the first digit. Nothing is consumed, so commas are only inserted.

## Writing The Solution

Read the input, call `addCommas`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length * amount length) and the extra space is O(total length).

Common mistake: using `(\d{3})+`, which gives the western `4,567,890`.

**A lookahead looks at what follows and takes nothing.**
