## Problem

**Choose the servers and the three numbers of the health check so that a death loses few requests, healthy servers stay in use, and load and price hold.**

```text
Input
2
{"rate": 1800, "server_rps": 1000, "lanes": 40, "misses": [[1, 50], [2, 10]], "lost_limit": 6000, "alarms_a_day": 5, "server_price": 500, "check_price": 2, "budget": 2150}
{"rate": 1800, "server_rps": 1000, "lanes": 40, "misses": [[1, 50], [2, 10]], "lost_limit": 3000, "alarms_a_day": 5, "server_price": 500, "check_price": 2, "budget": 2150}

Output
{"servers": 4, "interval_s": 3, "timeout_s": 2, "threshold": 3}
lost:ok alarms:ok load:ok cost:ok
null
no design
```

Four servers, checked every 3 seconds with a timeout of 2 and 3 misses. A death is noticed after 11 seconds and loses 4950 requests, at 4.6 false alarms a day.

## Understand The Problem

- Each miss that you ask for cuts the false alarms many times over, but adds a whole interval to the time to notice.
- All lanes check all servers, so the checks grow with both.
- More servers make each share smaller, so a death loses less.

> **Note:** The load is counted with one server dead. That is when the others need the room.

## Coming Up With The Solution

### Example 1: two ways to be quick

A server misses 1 check in 10. Checking every 6 seconds with 2 misses takes 12 seconds plus the timeout, and 1 run in 100 is false. Checking every 2 seconds with 6 misses takes the same time, and only 1 in a million is false.

**Why this example?** The second way has three times the checks and still far fewer false alarms. Only the work of the checks speaks against it.

### Brute force

All 2400 settings with each number of servers up to 200 make 480000 designs a case.

### Optimal

Do not choose the servers first. Go through the settings, with only those timeouts that stand in the list: at most 6 times 30 times 8. For each, the load and the lost requests both give a fewest number of servers, by one division each. Take the larger. More would only raise the alarms and the price. Check the alarms, and keep the cheapest design.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rows · intervals · thresholds) per case and the extra space is O(1).

Common mistake: Sizing the servers for the load and tuning the checks afterwards. Sometimes no check is quick enough for four servers without too many false alarms, but with six the share of a dead one is small enough.

**Interval, threshold and servers all save requests, each at its own price, so weigh them together.**
