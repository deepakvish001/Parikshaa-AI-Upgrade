## Problem

**Send each night only the lines by which the bill must change, and keep paid days as they are.**

```text
Input
1
{"nights": [{"locked": 0, "events": [{"truck": "GA-03", "day": 5, "minute": 600, "door": "open"}, {"truck": "GA-03", "day": 5, "minute": 640, "door": "shut"}]}, {"locked": 0, "events": [{"truck": "GA-03", "day": 5, "minute": 700, "door": "open"}, {"truck": "GA-03", "day": 5, "minute": 712, "door": "shut"}, {"truck": "GA-03", "day": 6, "minute": 500, "door": "open"}, {"truck": "GA-03", "day": 6, "minute": 505, "door": "shut"}]}, {"locked": 5, "events": [{"truck": "GA-03", "day": 5, "minute": 800, "door": "open"}, {"truck": "GA-03", "day": 5, "minute": 803, "door": "shut"}]}]}

Output
[[{"day": 5, "kind": "total", "minutes": 40, "truck": "GA-03", "version": 1}], [{"day": 5, "kind": "total", "minutes": 52, "truck": "GA-03", "version": 2}, {"day": 6, "kind": "total", "minutes": 5, "truck": "GA-03", "version": 1}], [{"day": 5, "kind": "extra", "minutes": 3, "truck": "GA-03"}]]
```

In sample 1 day 5 goes out as 40, then as 52 in version 2, and after payment as an extra of 3. The three lines together say 55, which is the truth.

## Understand The Problem

- A late event can make the total larger or smaller. A late `"shut"` cuts an opening short.
- `total` takes the place of what was there, `extra` is added to it. The receiver must know which is which, so `kind` says it.
- Billed so far is one number: it is set by a total and moved by an extra.

> **Note:** Agree on two things with the customer before you build this: from when on a day is locked, and who looks at an extra that is large.

## Coming Up With The Solution

### Example 1: a milk book in the kitchen

On Monday 3 litres were written. A slip found on Tuesday says 1 more: the page is still open, so 4 is written in place of 3. On the 1st the month is paid. Another slip says that one bottle was given back: next month gets a line of -1.

**Why this example?** It has the open page, the paid month and a change downwards.

### Brute force

Each night work out every day from all events, minute by minute, and add up all lines sent before. It is slow but plain, and it is how a clerk would check you.

### Optimal

Keep the events by truck and day in a dict from minute to door, which swallows repeats. Work out only the keys with news tonight. Compare with the number billed so far, and choose by `locked` between a new version and a difference.

## Writing The Solution

Make one `Bills`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(e · d log d) per case, for e events and d events in one truck's day and the extra space is O(e).

Common mistake: Adding the late event to the old number. A total made of pairs cannot be mended that way; it must be worked out again.

**Keep the events, not only the total, and tell the receiver whether a line replaces or adds.**
