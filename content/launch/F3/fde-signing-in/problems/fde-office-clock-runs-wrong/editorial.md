## Problem

**Work out the service's time now from the `Date` of its earlier answers.**

```text
Input
1
{"now": 1798514700500, "replies": [{"sent": 1798514580000, "back": 1798514580200, "headers": {"Date": "Tue, 29 Dec 2026 03:30:00 GMT"}}]}

Output
1798515120
```

The middle of the call was 100 milliseconds after it left. At that moment the service was ahead by nearly seven minutes, and it still is.

## Understand The Problem

- `sent`, `back` and `now` are all from the same wrong clock. That does no harm, because only differences are used.
- `Date` has whole seconds, so the result can be wrong by a second. The service allows five minutes.
- A short way tells the time more exactly than a long one.

> **Note:** Tell the customer as well. A wrong clock also spoils their logs and their backups.

## Coming Up With The Solution

### Example 1: a call that left at 1000 and came back at 5000

The `Date` says second 90. The middle is 3000, so the service is ahead by 90000 − 3000 = 87000. When the PC shows 10000, the service has 97000, that is second 97.

**Why this example?** With `back` in place of the middle we would get 95, two seconds less.

### Brute force

Walk back from the newest answer, read each date by hand, stop after five usable ones and sort them. It gives the same answer with much more code for the date.

### Optimal

Three small steps after each other: throw out what cannot be trusted, keep the last five, take the shortest way. Then one difference is added to `now`. For the tie, look at the newest first.

## Writing The Solution

Read the input, call `signing_time`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) per case and the extra space is O(r).

Common mistake: Taking the last answer because it is the freshest. If it came from a store or was twenty seconds on its way, it is the worst witness.

**A good witness is fresh, direct and quick.**
