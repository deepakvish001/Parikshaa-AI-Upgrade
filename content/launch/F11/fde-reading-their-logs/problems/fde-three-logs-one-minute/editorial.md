## Problem

**Join three logs with three ways of writing time into one list, and cut out one stretch of it.**

```text
Input
1
{"logs": {"gateway": ["{\"ts\": 1791603901250, \"msg\": \"order 8841 accepted\"}", "{\"ts\": 1791603905000, \"msg\": \"order 8841 lost\"}"], "risk": ["10-10-2026 09:15:01,300 WARN margin low for 8841", "10-10-2026 09:15:03,007 ERROR no limit file", " at Margin.check(line 41)", " at Rules.load(line 9)"], "link": ["2026-10-10T03:45:02Z sent 8841"]}, "start": "2026-10-10 09:15:00", "end": "2026-10-10 09:16:00"}

Output
[{"at": "2026-10-10 09:15:01.250", "from": "gateway", "more": 0, "text": "order 8841 accepted"}, {"at": "2026-10-10 09:15:01.300", "from": "risk", "more": 0, "text": "WARN margin low for 8841"}, {"at": "2026-10-10 09:15:02.000", "from": "link", "more": 0, "text": "sent 8841"}, {"at": "2026-10-10 09:15:03.007", "from": "risk", "more": 2, "text": "ERROR no limit file"}, {"at": "2026-10-10 09:15:05.000", "from": "gateway", "more": 0, "text": "order 8841 lost"}]
```

On one line of time the risk engine's error at 09:15:03.007 stands before the gateway's lost order at 09:15:05.

## Understand The Problem

- Milliseconds since 1970 in UTC are the common form; only `at` is written in Indian time again.
- A line without a time is part of the entry above, whatever it begins with.
- A whole second is taken as `.000`, so the link's line may stand a little too early.

> **Note:** Tell the teams this last point. An order that rests on less than a second between link and the others proves nothing.

## Coming Up With The Solution

### Example 1: two entries around midnight

Link says `2026-03-31T19:00:00Z`. Plus 5:30 this is 1 April, 00:30:00. Risk says `01-04-2026 00:29:59,900`. So risk comes first, although its file has the later date.

**Why this example?** Dates change with the zone too, not only hours.

### Brute force

Write every time as Indian text by hand, with month lengths and leap years, and take out the smallest again and again. Good as a check, slow for thousands of lines.

### Optimal

Turn each entry into its milliseconds. In the risk file remember the last entry and count each line without a time for it; without an entry above, drop the line. Add the entries in the order gateway, risk, link and sort by the time alone: a stable sort keeps this order for equal times. The window is cut last.

## Writing The Solution

Read the input, call `one_timeline`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per case and the extra space is O(n).

Common mistake: Cutting the window while reading. The trace of an entry outside then sticks to the last entry inside.

**First whole entries, then one clock, then the window.**
