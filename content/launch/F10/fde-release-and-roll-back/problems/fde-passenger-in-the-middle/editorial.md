## Problem

**Stop one of two servers so that no passenger is refused and no paid sale is lost.**

```text
Input
1
{"notice": 5, "limit": 30, "sales": [{"id": "S1", "at": -3, "takes": 10, "pays": 6}, {"id": "S2", "at": 2, "takes": 9, "pays": 4}, {"id": "S3", "at": 8, "takes": 5, "pays": 2}]}

Output
{"log": [[0, "not ready"], [5, "door closed"], [11, "stop"]], "lost": 0, "refused": 0}
```

The door closes at 5. `S1` ends at 7 and `S2` at 11, so the server stops at 11.

## Understand The Problem

- The router learns of the stop late. Until then every refusal is seen by a passenger.
- An idle server during the notice is not free: someone may still come.
- `paid` changes with time, so the last look decides.

> **Note:** The limit is a promise to the station. Without it one forgotten sale keeps the update from starting all night.

## Coming Up With The Solution

### Example 1: a quiet station

Notice 3, limit 8. One sale begins at 2, takes 20 and is paid after 4 seconds. The door closes at 3. Looks from 3 to 7 find it open. At 8 the limit is reached; it was paid at 6, so it is kept, and the server stops at 8.

**Why this example?** At the door the sale was not paid yet, at the limit it was.

### Brute force

From the full list of sales, work out the last end and the stop. That proves the answer, but a real server does not know when a passenger will finish.

### Optimal

Say not ready, sleep `notice`, close the door. Loop while sales are open and the clock is below `limit`, one second at a time. Ask for the open sales again, keep the paid ones, cancel the rest, stop.

## Writing The Solution

Read the input, call `shut_down`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(limit) looks per case and the extra space is O(1).

Common mistake: Closing the door first because "we are stopping". The router goes on sending, and each new passenger gets a refusal.

**First stop the stream, then empty the pipe, and only then turn off the pump.**
