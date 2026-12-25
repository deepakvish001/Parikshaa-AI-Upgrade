## Problem

**How do you rewrite every day/month/year date in a note as year-month-day and leave the rest alone?**

```text
Input                                   Output
2                                       Admit 2026-03-05, discharge 2026-11-17.
Admit 5/3/2026, discharge 17/11/2026.   Ward 3/4, bed 12.
Ward 3/4, bed 12.
```

In the first note both dates match, and each is rebuilt from its three parts with zeros added. The second note has only two numbers around one `/`, so nothing matches.

## Understand The Problem

- A one-digit day or month gets a leading `0`.
- A digit or `/` next to the text means it is part of something longer, not a date.

> **Note:** a string pattern or a pattern without `g` changes only one place.

## Coming Up With The Solution

### Example 1: a date inside a longer code

Take `7/8/2026 and 41/7/8/2026`. The first date starts the line and a space follows, so it becomes `2026-08-07`. In the code, `41/7/8/2026` could give `7/8/2026` from its second part, but a `/` stands just before it, so `(?<![\d/])` refuses. Starting at `41/7/8` fails too, because the year needs 4 digits.

**Why this example?** it shows why both sides must be looked at.

### Brute force

Scan every position, read digits and slashes by hand and copy everything else. It works, but the counting of digits is long.

### Optimal

Capture day, month and year with three groups. The lookbehind `(?<![\d/])` and the lookahead `(?![\d/])` test the neighbours without taking them, so they are not replaced, and two dates with one space between them both match. The `g` flag repeats the replacement along the whole line. A replacement function receives the groups, pads day and month with `padStart`, and returns them in the new order.

## Writing The Solution

Read the input, call `fixDates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(total length).

Common mistake: writing `$3-$2-$1` and forgetting that `5` must become `05`.

**Capture what you want to move, and only look at what must stay.**
