## Problem

**Give each request one ID and carry it through the log, the calls and the reply.**

```text
Input
2
{"request": {"path": "/book/118", "headers": {"X-Request-Id": "gate-7f3a90"}, "needs": ["patients"]}, "fresh": ["new-00001"], "answers": {}}
{"request": {"path": "/book/119", "headers": {"X-Request-Id": "abc"}, "needs": ["machines", "sms"]}, "fresh": ["new-00002"], "answers": {"machines": 503}}

Output
{"calls": [["patients", "gate-7f3a90"]], "log": [{"event": "in", "id": "gate-7f3a90", "path": "/book/118"}, {"event": "call", "id": "gate-7f3a90", "status": 200, "to": "patients"}, {"event": "out", "id": "gate-7f3a90", "status": 200}], "made": 0, "reply": {"headers": {"X-Request-Id": "gate-7f3a90"}, "status": 200}}
{"calls": [["machines", "new-00002"]], "log": [{"event": "in", "id": "new-00002", "path": "/book/119"}, {"event": "call", "id": "new-00002", "status": 503, "to": "machines"}, {"event": "out", "id": "new-00002", "status": 502}], "made": 1, "reply": {"headers": {"X-Request-Id": "new-00002"}, "status": 502}}
```

The first caller's ID is good, so it is kept and no new one is made. The second ID is too short; the new one goes to `machines`, and also into the reply of the failure.

## Understand The Problem

- Header names do not care about capital letters, values do.
- A bad ID is replaced, never repaired.
- The `out` line and the reply come after a failure too.

> **Note:** The next system does the same: it takes the ID you send, or makes one. This is why the rule for a good ID should be written down once for all of them.

## Coming Up With The Solution

### Example 1: a walk-in patient on a Monday

The header `X-REQUEST-ID` holds `ward 3`. A blank is not allowed, so `new-1` is made. The lines say `new-1` in, `patients` 200, `machines` 500, out 502. `sms` is never called.

**Why this example?** It has a bad ID and a failure in one request.

### Brute force

Foresee the whole story from the case: which calls happen, which lines follow. It needs the answers in advance, which a real desk does not have.

### Optimal

Choose the ID in one place at the top and never touch it again. Then loop over the systems, log after each call, and leave the loop at the first status that is not 200. The end of the function is the same for success and failure.

## Writing The Solution

Read the input, call `serve`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h + s) per case and the extra space is O(1).

Common mistake: Checking the ID with a pattern that ends in `$`. In Python that also accepts a line break as the last character, and the line after it in the log is one that nobody wrote.

**One ID, chosen once, written everywhere.**
