## Problem

**Give each of five features a mode, then rent the workers that keep all of them fresh, at the lowest cost.**

```text
Input
2
{"features": [{"events": 300, "scan_s": 60, "run_price": 1, "stale_min": 5, "exact": 0}, {"events": 900, "scan_s": 600, "run_price": 2, "stale_min": 20, "exact": 0}, {"events": 200, "scan_s": 300, "run_price": 2, "stale_min": 90, "exact": 0}, {"events": 100, "scan_s": 1200, "run_price": 5, "stale_min": 1500, "exact": 0}, {"events": 400, "scan_s": 1800, "run_price": 9, "stale_min": 2880, "exact": 1}], "worker_eps": 1000, "batch_price": 200, "live_price": 300, "stream_price": 400, "budget": 1240}
{"features": [{"events": 300, "scan_s": 60, "run_price": 1, "stale_min": 5, "exact": 0}, {"events": 900, "scan_s": 600, "run_price": 2, "stale_min": 20, "exact": 0}, {"events": 200, "scan_s": 300, "run_price": 2, "stale_min": 90, "exact": 0}, {"events": 100, "scan_s": 1200, "run_price": 5, "stale_min": 1500, "exact": 0}, {"events": 400, "scan_s": 1800, "run_price": 9, "stale_min": 2880, "exact": 1}], "worker_eps": 1000, "batch_price": 200, "live_price": 300, "stream_price": 400, "budget": 1200}

Output
{"f1": 0, "f2": 0, "f3": 0, "f4": 3, "f5": 3, "batch_workers": 1, "live_workers": 2}
fresh:ok done:ok live:ok exact:ok cost:ok
null
no design
```

The tank has to be live. With the stream paid, milk goes live too, and then a single batch worker is enough for the rest.

## Understand The Problem

- Live is paid by events, batch by runs and by the workers who must finish them in time.
- All batch runs meet at midnight, so a daily job can make a ten-minute job late.
- Pay may wait, but it must be right. That is a reason for batch, not a weakness.

> **Note:** The run at midnight is the worst of the day. At other times fewer runs start together.

## Coming Up With The Solution

### Example 1: the hidden cost of a neighbour

Say a run of 600 seconds comes before one of 60, and the second feature has 5 minutes left after its period. It ends after 660 worker-seconds, so 300 seconds ask for 3 workers. Alone it would need 1.

**Why this example?** The small feature waits for the large one, and extra workers pay for that. Making the large one live, or the small one, ends the wait.

### Brute force

All plans with all pairs of worker counts are over 41 million designs.

### Optimal

The modes are the real choice, and there are only 1024 plans. Drop those with a live exact feature or a period that is too long. In each other plan walk through the batch features in order, adding up the work. Each one asks for `work / (60 * (stale_min - period))` workers, and `done` asks for the total within the shortest period. The largest of these, rounded up, is the least that holds. The live side is one division.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(plans · features) and the extra space is O(1).

Common mistake: Choosing for each feature alone. The stream, the workers and the midnight queue are shared, so the cheapest five choices are not the cheapest plan.

**Ask of each feature how old its number may be, then price the five together.**
