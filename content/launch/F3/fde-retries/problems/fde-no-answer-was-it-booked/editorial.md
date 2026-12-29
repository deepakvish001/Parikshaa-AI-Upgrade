## Problem

**Book exactly one pickup through an API that loses answers and does not recognise repeats.**

```text
Input
2
{"ref": "TEA-7", "lag": 5, "tries": 3, "old": 0, "calls": [{"status": 0, "done": false, "shows": 0}, {"status": 201, "done": true, "shows": 1}], "finds": [0, 0]}
{"ref": "TEA-8", "lag": 5, "tries": 3, "old": 0, "calls": [{"status": 422, "done": false, "shows": 0}], "finds": [0]}

Output
{"books": 2, "open": ["B-1"], "returned": "B-1"}
{"books": 1, "open": [], "returned": null}
```

For TEA-7 the list is still empty after 5 seconds, so nothing was booked and the second try is safe. TEA-8 has a mistake that no repeat can mend.

## Understand The Problem

- A timeout has two stories behind it, and only the courier's list can tell them apart.
- An empty list is a proof only after `lag` seconds.
- Your own `ref` is what makes the look possible: it must be fixed before the first call.

> **Note:** If the courier ever offers idempotency keys, use them. Then the repeat itself is safe and this whole dance is over.

## Coming Up With The Solution

### Example 1: a lost answer on the last try

`tries` 1, `lag` 6. The call returns 500. Wait 6 seconds, look: `B-1` is open. Return it. Without the look the clerk would book by telephone, and two riders would come.

**Why this example?** No try is left, and still there is something to do: the last answer is unknown like every other.

### Brute force

Read in the courier's notes what each call really did. That is how the tests are checked, but at the counter nobody has these notes, only answers that may be lost.

### Optimal

Repeat up to `tries` times: book, return on 201, go on after 429 or 503, stop on a final status. After an unknown one sleep `lag`, ask `find` until it answers 200, and return the open booking if there is one. Only an answered look without an open booking leads to the next try.

## Writing The Solution

Read the input, call `book_once`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(tries) bookings and one look or more for each unknown one and the extra space is O(1).

Common mistake: Looking at once. The list is a few seconds behind, says "nothing", and the program trusts it and sends the second rider.

**Unknown is a third result beside yes and no, and it asks for a look.**
