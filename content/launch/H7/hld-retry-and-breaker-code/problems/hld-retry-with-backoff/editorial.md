## Problem

**Send one reading, and repeat the call with growing, scattered waits only while the error may pass by itself.**

```text
Input                         Output
4                             can1 ok calls 0 60 300 end 310
100 500 4                     can2 ok calls 310 end 325
50 20 100
can1 busy:10 lost:200 ok:10
can2 ok:15
```

`can1` fails twice in ways that may pass. The waits are half of 100 and a fifth of 200, so the calls begin at 0, 60 and 300.

## Understand The Problem

- `busy` and `lost` speak about this moment. A little later the same call may work.
- `wrong` and `barred` speak about the reading or the booth. The same call gives the same answer for ever.
- `limit` counts calls, not retries: with 4 there are at most 3 waits.

> **Note:** The jitter numbers are given only so that tests can be repeated. A real booth draws them at random.

## Coming Up With The Solution

### Example 1: a booth in a power cut

Take `base` 40, `cap` 100, `limit` 4 and jitter 50 each time, with calls of 0 ms that all fail. The full waits are 40, 80 and 100, so the real ones are 20, 40 and 50. The calls begin at 0, 20, 60 and 110.

**Why this example?** The third full wait would be 160 and is cut to 100. Without a cap, retry 10 would come after many minutes, long after the office is well again.

### Brute force

The timetable can be worked out on paper: find the last call, then add the waits. It is a good check, but a real booth does not know the statuses in advance.

### Optimal

Call once before the loop. Then, for each retry, first ask whether the status is worth a new try. If so, double, cut at the cap, take the jittered part, wait and call. The loop runs `limit` − 1 times, so there can be no wait after the last call.

## Writing The Solution

Read the input, call `deliver`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(limit) per reading and the extra space is O(1).

Common mistake: Cutting at the cap after the jitter. The numbers look alike, but once the doubled time is far above the cap nearly every booth waits exactly `cap`. All the booths then come back at the same moment, which is just what jitter should prevent.

**Grow the wait to give the office rest, scatter it to break up the crowd, and never repeat a call that cannot succeed.**
