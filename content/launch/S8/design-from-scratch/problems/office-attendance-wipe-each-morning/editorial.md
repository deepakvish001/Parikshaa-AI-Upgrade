## Problem

**Keep each day's first punch and wipe everything at once every morning.**

```text
Input         Output
8             540
punch 7 540   555
punch 3 555   540
punch 7 600   2
present       -1
newday        610
when 7        1
punch 7 610
present
```

Ids 7 and 3 punch, and the second punch of 7 keeps 540. Two are present. After the new day nobody is, until 7 punches at 610.

## Understand The Problem

- Only the first punch of a day is kept.
- `newDay` removes all entries and the count.
- Days may follow each other with no punches at all.

> **Note:** Ask how often the wipe happens. If it is rare, plain clearing is fine; here it can be most of the calls.

## Coming Up With The Solution

### Example 1: three days with one worker

On day 1, id 8 punches at 500, stored with stamp 1. Day 2 starts: the stamp of id 8 is 1 and today is 2, so it reads as absent. It punches at 520 and gets stamp 2. Day 3 starts, and again it reads as absent, without any box being touched.

**Why this example?** The old value stays in memory, and only the stamp tells you it is dead.

### Brute force

Keep a list of today's punches and search it. Lookups cost the length of the list. Clearing a fixed table of a million boxes each morning is worse: up to 10^11 writes.

### Optimal

Keep `day`, starting at 1. For every id store the day of writing and the minute. A punch writes only if the stored day differs from `day`, and then raises the count. `when` trusts the minute only if the stored day is today. `newDay` raises `day` and sets the count to 0.

## Writing The Solution

Make one `AttendanceSheet`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:office-attendance-wipe-each-mo-run]]

The time complexity is O(1) for each operation and the extra space is O(largest id).

Common mistake: moving to a new day but forgetting to set the count back to 0.

**Do not erase old data; make it expire.**
