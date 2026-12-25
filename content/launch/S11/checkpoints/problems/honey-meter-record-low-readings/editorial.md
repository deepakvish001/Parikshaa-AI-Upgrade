## Problem

**Count the days on which the meter shows a new lowest value, and report the last of them.**

```text
Input       Output
2           4 6
10 10 7 8   3 2
5 10 7 8
```

From 8 the meter falls by 3 twice with a step of one day. Then it needs a step of four days, which falls by 2 and reaches 0 on day 6.

## Understand The Problem

- After a record with reading v, only a step that lowers the reading by 1 to v matters.
- The next record is the smallest such step, counted from the record day.
- A reading of 0 can never be beaten.

> **Note:** N and m reach a thousand million, so neither days nor records can be walked one by one.

## Coming Up With The Solution

### Example 1: a step that repeats

Take m = 100, a = 90 and b = 99. One day lowers the reading by 10, so days 1 to 9 are records with readings 89 down to 9. All nine come from one division, 99 // 10. Below 10, a step of one day no longer helps.

**Why this example?** It shows why records must be taken in groups.

### Brute force

Simulate every day and remember the lowest reading. This can be a thousand million steps for one line.

### Optimal

Keep two moves of the meter: the best fall (down, taking down_days days) and the best rise (up, taking up_days days). If down is at most the reading, apply it as many times as the reading and the day limit allow. If down is too big, make it smaller by adding rises: each added rise lowers the fall by up and costs up_days more days. Add only as many as needed to fit under the reading, so no useful step is skipped. If the rise is the bigger of the two, shrink it with falls in one division. This is Euclid's algorithm with day counts attached, so it takes about log m rounds.

## Writing The Solution

Read the input, call `recordLows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:honey-meter-record-low-reading-run]]

The time complexity is O(T · log m) and the extra space is O(1).

Common mistake: Reducing the fall completely in one division. It skips the step lengths in between, and some of them give records.

**Prefix minima of a linear function modulo m follow the Euclidean algorithm.**
