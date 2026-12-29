## Problem

**Cut a period into the fewest requests that the archive accepts, with no day lost and none twice.**

```text
Input                                                      Output
2                                                          [["2025-04-03", "2025-04-07"], ["2025-04-07", "2025-04-11"], ["2025-04-11", "2025-04-13"]]
{"first": "2025-04-03", "last": "2025-04-12", "days": 4}   [["2025-06-30", "2025-07-01"]]
{"first": "2025-06-30", "last": "2025-06-30", "days": 7}
```

In case 1 the period holds 10 days, so there are requests of 4, 4 and 2 days. In case 2 one day becomes a request that ends on the next day.

## Understand The Problem

- The officer's `last` is a day she wants; the archive's `to` is a day it leaves out.
- A request may be cut short by its length, by the month or by the end of the period.
- Where one request ends the next one begins, so days cannot fall between two.

> **Note:** Such small requests also make a stopped load cheap to continue.

## Coming Up With The Solution

### Example 1: the last days of a February

From 26 February to 3 March 2025 with `days` 5. The day after the period is 4 March. From 26 February, five days would end at 3 March, but the month ends at 1 March, so the request is 26 February to 1 March. From 1 March the period ends first: 1 March to 4 March.

**Why this example?** Each of the two requests is cut by a different limit.

### Brute force

Write out every day and put it into the open group while the group has room and the month is the same. It touches each day once, which is fine for some years, but for many offices with long periods it does needless work.

### Optimal

Stand on the first day. The next end is the smallest of three days: this day plus `days`, the first day of the next month and the day after `last`. Note the request, jump to its end and repeat until the period is over.

## Writing The Solution

Read the input, call `cut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) per case, r requests and the extra space is O(r).

Common mistake: Passing the officer's `last` on as `to`. Everything looks right, and the last day of the period is missing in the new system.

**Change "until and with" into "up to, not with" once, at the door, and never again inside.**
