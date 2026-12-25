## Problem

**Find the earliest second up to T in which the most drummers hit.**

```text
Input   Output
3 8     6 3
3 2 3
```

Periods 3 and 3 and 2 all divide 6, so second 6 has three hits and no other second up to 8 has more than two.

## Understand The Problem

- Drummer `i` hits at second `s` exactly when `p[i]` divides `s`.
- Equal periods count once for each drummer.
- A period above `T` never appears in the recording.

> **Note:** Drummers with the same period behave the same, so only the count of each period matters.

## Coming Up With The Solution

### Example 1: two periods

Periods 2 and 4 with T = 8. Period 2 adds 1 to seconds 2, 4, 6 and 8. Period 4 adds 1 to seconds 4 and 8. Seconds 4 and 8 have loudness 2, and the earlier one is 4.

**Why this example?** It shows both the adding over multiples and the tie between two seconds.

### Brute force

For every second check every drummer. That is up to 100000 · 200000 = 20 billion checks.

### Optimal

Make `have[q]`, the number of drummers with period `q`, for `q` up to `T`. For every `q` with `have[q] > 0`, add `have[q]` to seconds `q`, `2q` and so on. Period `q` costs `T / q` steps, and the sum of `T / q` is about `T log T`. Then take the first largest value.

## Writing The Solution

Read the input, call `loudestSecond`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:drum-circle-loudest-second-run]]

The time complexity is O(n + T log T) and the extra space is O(T).

Common mistake: looping over the multiples once per drummer. With 100000 drummers of period 1 this is as slow as brute force.

**Group equal values first, then walk multiples.**
