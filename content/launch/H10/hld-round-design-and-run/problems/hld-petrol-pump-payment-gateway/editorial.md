## Problem

**Choose zones, servers, timeout and tries together, so that payments succeed in time, with a zone down, within the budget.**

```text
Input
2
{"payments": 100, "answers": [[200, 60], [500, 90], [2000, 98]], "copy_ms": 20, "gap_ms": 100, "wait_ms": 3000, "paid_of_10000": 9900, "bank_calls": 150, "workers": 10, "server_price": 10, "zone_price": 30, "budget": 180}
{"payments": 100, "answers": [[200, 60], [500, 90], [2000, 98]], "copy_ms": 20, "gap_ms": 100, "wait_ms": 1000, "paid_of_10000": 9900, "bank_calls": 150, "workers": 10, "server_price": 10, "zone_price": 30, "budget": 1000}

Output
{"zones": 2, "servers": 6, "timeout_ms": 500, "tries": 2}
paid:ok wait:ok bank:ok workers:ok cost:ok
null
no design
```

Two tries of 500 ms reach 99%. They need 37.2 busy workers, so the one zone that is left must have 6 servers.

## Understand The Problem

- The timeout decides three things: how many calls are cut, how long the driver waits and how long workers are held.
- A retry is a new call for the bank and new work for the servers.
- A zone more costs its price and a copy, but the reserve in each zone gets smaller.

> **Note:** Only the workers are counted with one zone down. The other needs do not depend on it.

## Coming Up With The Solution

### Example 1: busy workers from time

Say 200 payments a second hold a worker for half a second each. Then 100 workers are busy at any moment. If the bank gets slower and a payment takes 2 seconds, 400 are busy, with not one payment more.

**Why this example?** This is how a slow partner brings down a healthy gateway. The timeout is what keeps the held time small.

### Brute force

The ranges give 4 zones, 50 timeouts, 5 tries and 100 server counts: 100,000 designs for one gateway.

### Optimal

Let the first three numbers run and work the fourth out. As timeouts only the rows of `answers` count, since waiting past one row without reaching the next holds workers for nothing. That leaves at most 3 times 8 times 5 combinations. For each, `paid`, `wait` and `bank` say yes or no. The mean held time then gives the busy workers, and one division, rounded up, gives the servers in each zone. Keep the cheapest.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(zones · rows · tries) and the extra space is O(1).

Common mistake: Setting the timeout first, by feeling, and the servers later. A generous timeout looks kind to the bank, yet it fills the workers and leaves no time for a second try.

**A timeout is a decision about capacity, not only about patience.**
