## Problem

**Size queue, workers, batch, checkers and store together, so that alerts are quick and an outage is soon made good.**

```text
Input
2
{"sensors": 2000, "every_s": 10, "part_rps": 100, "call_ms": 300, "row_ms": 2, "check_rps": 200, "sms_s": 3, "away_s": 1800, "catch_s": 600, "node_writes": 3, "node_gb": 500, "keep_days": 90, "part_price": 5, "worker_price": 30, "node_price": 50, "budget": 155}
{"sensors": 2000, "every_s": 10, "part_rps": 100, "call_ms": 300, "row_ms": 2, "check_rps": 200, "sms_s": 3, "away_s": 1800, "catch_s": 600, "node_writes": 3, "node_gb": 500, "keep_days": 90, "part_price": 5, "worker_price": 30, "node_price": 50, "budget": 154}

Output
{"partitions": 3, "workers": 3, "batch": 350, "checkers": 0, "nodes": 1}
queue:ok alerts:ok catch_up:ok store:ok cost:ok
null
no design
```

Batches of 350 let 3 workers and one node clear the pile, and the alert still leaves within 9.25 seconds.

## Understand The Problem

- The pipeline is sized for the hour after an outage, not for a normal hour.
- Every worker more makes each batch fill more slowly, since it gets a smaller share of the readings.
- Checkers cost the same as workers, but they free the batch from the ten seconds.

> **Note:** The store must take what the workers can send, not only what the sensors send.

## Coming Up With The Solution

### Example 1: two workers or four

Say 100 readings a second and batches of 200. With 2 workers a batch fills in 4 s, with 4 workers in 8 s. The extra workers bring spare speed for the pile, and the alerts get four seconds later.

**Why this example?** Here more machines make a need worse. Such a need cannot be bought; the shape has to change.

### Brute force

The five ranges hold more than 10^11 designs.

### Optimal

The batch size pulls in every direction, so try all 500. For each, the fewest workers that catch up are best, because more of them delay alerts, press the store and need partitions. Then there are two shapes. Without checkers, test the alert time. With them, take just enough. Partitions and nodes follow, each as the largest of what its reasons ask for. Keep the cheapest of the at most 1000 designs.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(batch sizes) and the extra space is O(1).

Common mistake: Tuning the batch for the store alone and testing the alerts on a busy day. On a quiet day readings trickle in, batches fill slowly, and the warning comes after the potatoes are warm.

**What must be quick should not wait in line with what must be cheap.**
