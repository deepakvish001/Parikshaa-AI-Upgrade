## Problem

**For each reading, average the same meter's readings of the `w` days before it, and nothing else.**

```text
Input     Output
1         5.000000 0.000000 0.000000 4.000000
4 2 0
7 3 9.0
7 1 4.0
3 2 5.0
7 2 6.0
```

On day 3 meter 7 may use days 1 and 2, so 5; the broken program used days 2 and 3 and said 7.5.

## Understand The Problem

- The window ends yesterday, for every row of that day.
- It starts at `day - w`, and that day belongs to it.
- A meter without a past gets `empty`, never another meter's numbers.

> **Note:** On old rows today's units are already in the table, so nobody notices the mistake. At six in the morning they do not exist yet.

## Coming Up With The Solution

### Example 1: two meters, a window of 3 days

Meter 1 has 10 and 20 on days 0 and 1, meter 2 has 6 on day 0. With 2 as the distance between meters the keys are 2, 3 and 4. Three steps back from 4 lies 1, so even without today meter 2 would get (10 + 20) / 2 = 15 instead of `empty`. With the distance 5 the keys are 5, 6 and 10; from 10 back to 7 there is nothing.

**Why this example?** It shows the second complaint with three rows.

### Brute force

Walk over all rows for each row. With 40,000 rows that is 1.6 billion steps.

### Optimal

Keep the program's idea: one sorted key, two searches, running sums. Repair three places. The distance becomes the largest day plus `w` plus 1. Both searches use `side="left"`: the start then includes `day - w`, the end stops before today.

## Writing The Solution

Read the input, call `past_average`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Repairing only the end. The window is then one day short, which looks fine because it no longer cheats.

**A feature may hold only what was known when the guess was made.**
