## Problem

**Print the rain time in minutes.**

```text
Input   Output
2 15    Rain: 135 minutes
```

2 hours are 2 * 60 = 120 minutes. Add the 15 minutes to get 135.

## Understand The Problem

- `h` counts full hours.
- `m` counts the minutes after the full hours.
- One hour is always 60 minutes.

> **Note:** Only the hours are multiplied. The minutes are already in the unit we want.

## Coming Up With The Solution

### Example 1: a short shower and more

Take 3 hours and 5 minutes. The three hours give 60, 60 and 60, which is 180. The 5 extra minutes make 185, so the line is `Rain: 185 minutes`.

**Why this example?** The minutes are small and not zero, so a forgotten addition is easy to notice.

### Brute force

You could add 60 once for every hour and then add the minutes. It works, but a multiplication does it in one step.

### Optimal

Both parts must be in minutes before they can be added. So compute `h * 60 + m`, keep it in `total` and print it between `Rain: ` and ` minutes`. Multiplication happens before addition, so no brackets are needed.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:monsoon-rain-total-minutes-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: using 100 minutes for an hour, or adding `h` and `m` without converting.

**Change everything to one unit, then add.**
