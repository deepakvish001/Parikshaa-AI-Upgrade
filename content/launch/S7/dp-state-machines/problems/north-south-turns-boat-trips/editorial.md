## Problem

**Find the best earning with at most k trips that alternate between two grounds.**

```text
Input       Output
4 2         14
5 -1 -1 9
0 0 7 2
```

The first trip takes the 5 in the north. After one harbour day the second trip takes 7 and 2 in the south, so the total is 14.

## Understand The Problem

- `north[i]` and `south[i]` are the earnings of day `i` at each ground.
- The number of a trip decides its ground.
- A harbour day must separate two trips.

> **Note:** You cannot choose the ground freely. To fish south you must first have made a north trip, even a small one.

## Coming Up With The Solution

### Example 1: a small trip that opens the door

North is 1 then -9, and south is 0, 0, 20. Skipping north gives 0, because the only trip goes north. Taking the 1, resting a day, then fishing south gives 21.

**Why this example?** It shows that the trip number is a real part of the state.

### Brute force

Try all sets of sea days and name the grounds by turn. There are 2 to the power n sets.

### Optimal

For each `j` keep `sea[j]`, the best total while on trip `j`, and `home[j]`, the best total in harbour after `j` trips. Today `sea[j]` continues or starts from `home[j-1]`, and adds the ground of `j`. `home[j]` keeps its value or comes from yesterday's `sea[j]`. Updating `j` from `k` down to 1 keeps yesterday's values.

## Writing The Solution

Read the input, call `bestSeasonCatch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:north-south-turns-boat-trips-run]]

The time complexity is O(n · k) and the extra space is O(k).

Common mistake: starting trip `j` from `sea[j-1]`, which skips the harbour day.

**When runs are numbered, the number goes into the state.**
