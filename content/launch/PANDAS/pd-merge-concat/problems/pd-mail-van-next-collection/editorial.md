## Problem

**Which van takes each letter, and how long does the letter wait?**

```text
Input         Output
1             1 51 30
3 3 30        2 -1 -1
1 kota 100    3 51 0
2 puri 110
3 kota 130
51 kota 130
52 puri 141
53 kota 200
```

Letter 1 gets van 51 after exactly 30 minutes. Letter 2 would wait 31 minutes, so it gets `-1 -1`. Letter 3 meets van 51 at its own minute.

## Understand The Problem

- The van must be of the same office.
- The same minute counts, and so does a wait of exactly `limit`.
- The output follows the input, not the clock.

> **Note:** `merge_asof` needs sorted input, so the original order has to be saved first.

## Coming Up With The Solution

### Example 1: two letters, one van

Office agra has a van at minute 40. A letter posted at 45 finds no later van and gets `-1`. A letter posted at 25 gets it after 15 minutes. With the letters given in that order, the answers must also come in that order, so we number the rows before sorting.

**Why this example?** sorting changes the order, and the position column brings it back.

### Brute force

For every letter, check every van of its office and keep the earliest one in the window. It is correct, but with thousands of each it is millions of checks.

### Optimal

Add the position of each letter, sort the letters by `time` and the vans by their own time, renamed to `arrives` so both survive the join. Call `merge_asof` with `by="office"`, `direction="forward"` and `tolerance=limit`. Exact matches are allowed by default. Sort by position, compute the wait, and fill missing values with `-1` before changing the type to whole numbers.

## Writing The Solution

Read the input, call `next_van`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((l + v) log(l + v)) and the extra space is O(l + v).

Common mistake: leaving `NaN` or decimal numbers in `van` and `wait`, or forgetting `by` so a van of another office is taken.

**For "the next one after this time", think of `merge_asof`.**
