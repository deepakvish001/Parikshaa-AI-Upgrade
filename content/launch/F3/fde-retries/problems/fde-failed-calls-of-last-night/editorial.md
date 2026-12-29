## Problem

**Split the failed calls into those the program may repeat, those a person must check, and those somebody must correct.**

```text
Input
1
[{"id": "c1", "method": "GET", "error": "timeout"}, {"id": "c2", "method": "POST", "status": 422}, {"id": "c3", "method": "POST", "status": 503}, {"id": "c4", "method": "POST", "status": 500, "idem_key": "k-812"}]

Output
{"again": ["c1", "c3", "c4"], "check": [], "fix": ["c2"]}
```

`c1`, `c3` and `c4` may be repeated for three different reasons: a read, a call that was not done, and a key. `c2` has a mistake inside.

## Understand The Problem

- A status tells you two things: whether another try can pass, and whether the first one may have worked.
- `429` and `503` come before any work is done, so even a booking may be sent again.
- A timeout says nothing about the work. It only says that you did not hear the answer.

> **Note:** Another courier may use `503` differently. Read their page on errors and write your table from it before you trust it.

## Coming Up With The Solution

### Example 1: three calls of a book shop

`POST` with 502 and no key goes to `check`. `DELETE` with 502 goes to `again`, because a pickup cancelled twice is still cancelled. `POST` with 404 goes to `fix`.

**Why this example?** The same status 502 lands in two lists, so the status alone cannot decide.

### Brute force

Write one table with every failure twice, once for harmless calls and once for the others, and look up each call. It is as fast as the other way. The table is longer, but the customer can read it and correct it.

### Optimal

Walk through the log once. Take the `error`, or the `status` when there is none. If it is in the "not done" set, repeat. If it is in the "unknown" set, look at the method and the key. Everything else needs a correction. Adding each id at once keeps the order of the log.

## Writing The Solution

Read the input, call `sort_failures`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per night and the extra space is O(n).

Common mistake: Sorting by the first digit alone: 4 is our fault, 5 is theirs. Then 429 is never repeated, 501 is repeated for ever, and a booking that timed out is booked twice.

**Repeat what surely did not happen or what may happen twice; ask about the rest.**
