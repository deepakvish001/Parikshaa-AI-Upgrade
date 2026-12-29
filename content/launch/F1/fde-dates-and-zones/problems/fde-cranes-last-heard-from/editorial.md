## Problem

**Find the latest usable time of every machine when two units are mixed.**

```text
Input
1
{"messages": [{"machine": "TC-04", "ts": 1767225600}, {"machine": "TC-04", "ts": 1767312000500}, {"machine": "MC-2", "ts": "1767229200"}, {"machine": "MC-2", "ts": null}]}

Output
{"MC-2": "2026-01-01T01:00:00Z", "TC-04": "2026-01-02T00:00:00Z"}
```

The value `1767312000500` is in milliseconds, one day after `1767225600`, so it is the last word from TC-04.

## Understand The Problem

- The unit belongs to a single value, not to the file and not to the machine.
- A useless value is skipped, but its machine stays in the answer.
- Seconds and milliseconds can be compared only after converting.

> **Note:** With a customer, also count the skipped values and send them the list. Ten trackers that send 0 are ten trackers to repair.

## Coming Up With The Solution

### Example 1: two school buses with old and new trackers

Bus A sends 1700000000000 and then 1700000600. The first is in milliseconds and becomes 1700000000. The second is in seconds, ten minutes later, and wins.

**Why this example?** The smaller number is the later time.

### Brute force

For each machine look through the whole file, make a list of its dates and sort it. With many machines the same file is read again and again.

### Optimal

Read the file once. A value inside the known years as seconds is taken as it is. If it falls there after division by 1000, take that. Else skip it. Keep the greatest whole seconds for each machine.

## Writing The Solution

Read the input, call `last_heard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(m) for m machines.

Common mistake: Looking at the first row to choose the unit for the whole column. It works until one crane gets a new tracker.

**Use what the customer knows, the possible years, to judge every single value.**
