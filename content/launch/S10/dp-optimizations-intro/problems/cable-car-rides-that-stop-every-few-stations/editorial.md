## Problem

**Count the trips from station 1 to station n.**

```text
Input   Output
6       4
1 3
2 2
1 1
2 5
1 1
```

From station 1 the car stops at 2, 3 and 4. Station 2 leads to 4 and 6, station 3 to 4, and station 4 to 6. Four different trips reach station 6, and none reaches station 5.

## Understand The Problem

- `s[i]` is the step of the car at station i, and `m[i]` is the largest number of stops.
- You may get off only at a stop, and then take the car of that station.
- Stops above station `n` do not exist.

> **Note:** A trip is named by the stations where you get off, so each path is counted once.

## Coming Up With The Solution

### Example 1: two steps side by side

Take 5 stations. Station 1 has step 2 with 2 stops, so it gives 1 to stations 3 and 5. Station 3 has step 1 with 2 stops, so it gives 1 to stations 4 and 5. Station 4 has step 1, and gives 1 to station 5. Station 5 gets 1 + 1 + 1 = 3.

**Why this example?** The stops of step 2 skip station 4, so the two steps must be kept apart.

### Brute force

Add the ways of each station to every stop of its car. If every step is 1, that is about n²/2 = 1.2 · 10^9 additions.

### Optimal

Choose a limit, here 80. A car with a larger step has at most n / 80 stops, so add them one by one. For every step up to the limit keep a difference array. Add the ways at `i + s` and subtract them at `i + (last + 1) · s`, where last is the number of real stops. When you reach station i, the running value of step s at i is its own entry plus the value at `i − s`. So each step keeps s separate chains in one array. The ways of station i are the direct additions plus the values of all small steps. Both parts cost about n times 80 to n times 600.

## Writing The Solution

Read the input, call `countTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cable-car-rides-that-stop-ever-run]]

The time complexity is O(n · √n) and the extra space is O(n · √n).

Common mistake: using one difference array for all small steps. A ride of step 3 then lands on the stations in between. Also add the modulus after a subtraction.

**Split by the size of the step: many stops need a lazy trick, few stops need none.**
