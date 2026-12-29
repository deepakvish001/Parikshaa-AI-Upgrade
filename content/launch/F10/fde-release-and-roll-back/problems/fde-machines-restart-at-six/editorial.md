## Problem

**Answer two questions about a machine, one that leads to a restart and one that only turns passengers away.**

```text
Input
2
{"machine": {"started": 100, "set_up": true, "beat": 998, "leaving": false, "links": {"bank": {"must": true, "ok_at": 990}, "printer": {"must": true, "ok_at": 995}}}, "now": 1000, "limits": {"start": 60, "beat": 10, "link": 30}}
{"machine": {"started": 100, "set_up": true, "beat": 980, "leaving": false, "links": {"bank": {"must": true, "ok_at": 990}}}, "now": 1000, "limits": {"start": 60, "beat": 10, "link": 30}}

Output
{"alive": true, "ready": true, "waits_for": []}
{"alive": false, "ready": false, "waits_for": []}
```

In case 2 the beat is 20 seconds old and the limit is 10. The program is stuck, so it is neither alive nor ready.

## Understand The Problem

- `alive` depends on the machine alone, never on `links`.
- During the start another clock counts, since there is no beat yet.
- `waits_for` tells the station staff whom to call.

> **Note:** A start limit is still needed: a machine that hangs while setting up would otherwise hang for ever.

## Coming Up With The Solution

### Example 1: a machine whose fare table comes from the station server

Limits are 60, 10 and 30. At 800 the last beat is 795 and `fares` answered last at 750, 50 seconds ago. Alive is true, ready is false, and `waits_for` is `["fares"]`. At 805 the server answers, and at once the machine is ready again without a restart.

**Why this example?** It shows a machine that gets well by waiting.

### Brute force

Write down every complaint with a mark that says whether a restart would help. Alive means no marked complaint, ready means none at all.

### Optimal

One small test, "a time is there and at most so old", serves all three clocks. Choose the clock for alive by `set_up`. Collect the needed links that are not good. Ready joins alive, set up, not leaving, and an empty list.

## Writing The Solution

Read the input, call `health`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k log k) for k links and the extra space is O(k).

Common mistake: Giving both questions the same answer. Then one broken bank line restarts every machine in the city, at the busiest hour.

**Restart only what a restart can mend.**
