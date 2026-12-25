## Problem

**For each asked day, find which monitor has the duty, or 0 on a Sunday.**

```text
Input       Output
3 5 5       1 2 0 3 2
1 2 3 4 9
```

Day 1 is a Friday, so day 3 is a Sunday and prints 0. The working days 1, 2 and 4 get monitors 1, 2 and 3. Up to day 9 there is 1 Sunday, so day 9 is working day 8, and `(8 - 1) % 3 + 1` is 2.

## Understand The Problem

- A day number is not a weekday. Day `1` sits on weekday `w`.
- Only working days move the turn. A Sunday is jumped over.
- The day can be as large as `10^18`, so walking day by day is impossible.

> **Note:** A remainder is what is left after division. The weekdays form a cycle of length 7, and the monitors form a cycle of length `n`.

## Coming Up With The Solution

### Example 1: a start on a Saturday

Take 2 monitors with `w = 6`. Day 1 is a Saturday and goes to monitor 1. Day 2 is a Sunday and prints 0. Day 3 is a Monday, the second working day, so monitor 2 has it.

**Why this example?** A Sunday falls right after the start. It shows that the turn must not move on that day.

### Brute force

Walk from day 1 to the asked day and move the weekday and the turn together. For a day near `10^18` this never ends. Skipping whole weeks, each with 6 working days, already helps a lot.

### Optimal

Count Monday as 0. Day `d` then has weekday `(w - 1 + d - 1) mod 7`, so it is a Sunday exactly when `d + w - 1` is a multiple of 7. Since `w - 1` is between 0 and 6, the number of Sundays in days 1 to `d` is `(d + w - 1) // 7`. Subtract it from `d` to get `k` working days. The monitor is `(k - 1) % n + 1`: subtract 1, take the remainder, add 1, so the numbers run from 1 to `n`.

## Writing The Solution

Read the input, call `dutyStudents`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-sunday-off-duty-roster-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: writing `k % n`, which gives 0 for monitor `n`. Another one is keeping `10^18` in a floating number.

**In a cycle, shift to start at 0, take the remainder, and shift back.**
