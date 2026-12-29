## Problem

**Make the slip show the month's exact earning, rounded once.**

```text
Input
1
{"rate": 6000, "extra": 25, "fund": 12, "advance": 200, "shifts": [{"minutes": 480, "night": 0}, {"minutes": 480, "night": 60}]}

Output
{"advance": 200, "fund": 117, "in_hand": 658, "pay": 975}
```

At Rs 60 an hour every minute is a whole rupee, and the night hour adds 15. No shift has to be rounded, so the order of adding and rounding does not matter.

## Understand The Problem

- One unit is a rupee divided by 60, by 100 and by 100, so `parts * rate` is always a whole number.
- `pay` and `fund` are two figures, and each is rounded from the exact earning.
- `advance` is already in whole rupees.

> **Note:** Some wage rules really do round each day. That is a rule to ask for and to write down, never something a program does quietly.

## Coming Up With The Solution

### Example 1: six very short shifts

Two minutes at Rs 10 an hour are worth 0.33. Six such shifts are worth 2.00. Rounded one by one they are 0 each, and the slip says 0.

**Why this example?** It shows that the errors do not cancel: when shifts are alike, all go the same way.

### Brute force

Use exact fractions of a rupee for every part of every shift and round at the end. It is right and slower than whole numbers, which is no trouble for one month.

### Optimal

Add up `minutes * 100 + night * extra` for all shifts, multiply by `rate` once, and divide by the size of the unit when a figure is printed. For the fund the percent goes into the same division.

## Writing The Solution

Read the input, call `month_slip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) per worker and the extra space is O(1).

Common mistake: Rounding each shift to paise instead of rupees. The slips are nearly always right, and the complaint comes back in a month with thirty shifts.

**Add exactly, round once, and only what is printed.**
