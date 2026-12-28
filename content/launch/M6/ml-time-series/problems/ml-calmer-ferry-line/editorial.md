## Problem

**Draw two calmer lines from one series of counts and measure how much each still jumps.**

```text
Input         Output
1             10.000000 15.000000 40.000000 40.000000
4 2 0.5       10.000000 15.000000 37.500000 28.750000
10 20 60 20   10.000000 12.083333
```

On day 2 the count is 60. The even line gives the mean of 20 and 60, which is 40; the fading line goes from 15 half of the way to 60, which is 37.5.

## Understand The Problem

- Early days have a short stretch, and the mean is over the days that exist.
- The fading line needs no window: its last value holds the whole past.
- Wobble takes sizes, so an up and a down do not cancel.

> **Note:** Calm has a price. A line that wobbles less also notices a real change later.

## Coming Up With The Solution

### Example 1: a tea stall's cups

Cups 40, 80, 40 with window 3 and alpha 0.25. The even line is 40, 60, 53.333333. The fading line is 40, then 40 plus a quarter of 40, which is 50, then 50 minus a quarter of 10, which is 47.5. The wobbles are 13.333333 and 6.25.

**Why this example?** The window is not full until the last day, and one busy day shows how differently the two lines take it.

### Brute force

Add up each window again. With 30,000 days and a window of 30,000 that is about 450 million additions.

### Optimal

Keep running sums. The stretch for day `t` ends after day `t` and starts at `max(t + 1 - window, 0)`; one subtraction gives its sum, and its length is what you divide by. For the fading line go through the days once and keep only the last value. The wobble is the mean of the absolute differences.

## Writing The Solution

Read the input, call `calm_lines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Dividing by `window` on the first days. The line then starts near 0 and seems to show a growth that never happened.

**Choose how much you want to forget; that choice is also how late you will be.**
