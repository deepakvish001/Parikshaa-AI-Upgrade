## Problem

**Count the dry minutes and the spilled litres over the whole day.**

```text
Input     Output
10 40 2   21 3
25 4
5 8
```

In time order the visits are at 5 and at 25. The first one spills 3 litres, and there are dry stretches of 10 and 11 minutes.

## Understand The Problem

- The drum is full at minute 0.
- Water above `C` is lost at once.
- The day goes on after the last visit until minute `T`.

> **Note:** Between two visits nothing changes except that the water goes down by one each minute.

## Coming Up With The Solution

### Example 1: an empty drum waiting

Take a drum of 4 litres, a day of 12 minutes and one visit of 9 litres at minute 7. The drum is empty from minute 4, so 3 minutes are dry. The pour keeps 4 and spills 5. Then 5 minutes remain with 4 litres, so 1 more is dry.

**Why this example?** It has both kinds of loss, and the last part of the day after the visit.

### Brute force

Step through every minute. With 10^12 minutes this never finishes.

### Optimal

Sort the visits by minute. For each, the gap since the previous one uses up to as many litres as the drum has; the rest of the gap is dry. Then add the pour, count what is above `C` as spilled and cut the level back to `C`. After the last visit handle the gap up to `T` in the same way.

## Writing The Solution

Read the input, call `drumDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canteen-water-drum-dry-minutes-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting the stretch after the last visit, or keeping only one of two visits of the same minute.

**When little happens in a long time, jump from event to event.**
