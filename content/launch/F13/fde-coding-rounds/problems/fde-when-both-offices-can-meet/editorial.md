## Problem

**Find all windows in which two offices with different clocks are both open and not busy.**

```text
Input
1
{"offices": [{"offset": "+05:30", "opens": "10:00", "closes": "18:00", "off": ["Sat", "Sun"], "holidays": [], "busy": [{"from": "2026-03-12 12:00", "to": "2026-03-12 13:30", "state": "fixed"}, {"from": "2026-03-12 15:00", "to": "2026-03-12 16:00", "state": "cancelled"}]}, {"offset": "+04:00", "opens": "08:00", "closes": "16:00", "off": ["Fri", "Sat"], "holidays": [], "busy": [{"from": "2026-03-12 09:00", "to": "2026-03-12 10:00", "state": "maybe"}]}], "first": "2026-03-12", "last": "2026-03-15", "need": 45}

Output
[["2026-03-12 08:00", "2026-03-12 12:00"]]
```

In sample 1 only Thursday is a working day for both. After the busy times three common pieces remain, and only the one from 08:00 to 12:00 UTC has 45 minutes.

## Understand The Problem

- Whether a day is off is a question about the local date.
- An offset of `-03:30` belongs to the minus sign as a whole.
- `maybe` keeps the office busy, `cancelled` does not.

> **Note:** Ask Ms. Shirin whether 13:00 in Pune is lunch. If yes, it is one more busy entry for each day and not a new rule.

## Coming Up With The Solution

### Example 1: a workshop from 9 to 12 with a call from 9:30 to 10 inside it

Free from 9 at first. The workshop moves that to 12. The call ends at 10, which is earlier than 12, so nothing moves. The office is free from 12 on. Taking 10 would offer two hours in the middle of the workshop.

**Why this example?** Calendars of real teams are full of entries inside entries.

### Brute force

Mark every free minute of each office on the UTC line, keep those in both, and read the runs. It is easy to trust, but two weeks have 20160 minutes for each office.

### Optimal

For each local working day walk through the sorted busy entries with the time from which the office is free. Each gap is a free stretch; subtract the offset. The two lists are sorted. Compare the first stretch of each, note the common part if it is long enough, and drop the one that ends first.

## Writing The Solution

Read the input, call `common_windows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b log b + d · b) for d dates and b busy entries and the extra space is O(d + b).

Common mistake: Changing to UTC first and asking for the weekday afterwards. In the evening of one office UTC already has another date.

**Decide local things in local time, compare in UTC, and never let the free time move backwards.**
