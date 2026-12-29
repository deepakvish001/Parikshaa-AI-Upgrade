## Problem

**Keep the log of whole requests: all that failed, warned or were slow, and a share of the rest.**

```text
Input
1
{"percent": 0, "slow_ms": 3000, "lines": [{"n": 1, "id": "rq-1", "level": "info", "event": "book"}, {"n": 2, "id": "rq-2", "level": "info", "event": "book"}, {"n": 3, "id": "rq-1", "level": "error", "event": "machine"}, {"n": 4, "id": "rq-2", "level": "info", "event": "end", "ms": 210}, {"n": 5, "id": "rq-3", "level": "debug", "event": "query"}, {"n": 6, "id": "rq-1", "level": "info", "event": "end", "ms": 90}, {"n": 7, "id": "rq-3", "level": "info", "event": "end", "ms": 3000}]}

Output
{"close": [], "written": [[3, [1, 3]], [6, [6]], [7, [7]]]}
```

The error writes lines 1 and 3 together, `rq-2` disappears without a trace, and `rq-3` is kept because of its 3000 ms.

## Understand The Problem

- `written` shows when a line leaves your hands, not only which.
- `debug` lines are kept only for failures and for unfinished requests.
- A line without an ID is never held.

> **Note:** Holding lines costs memory. A real keeper also limits how many it holds, and writes a request that grows too large.

## Coming Up With The Solution

### Example 1: a request that is tried again

`rq-9` sends a `debug` line, an `error`, and its `end`: all three are written. Then `rq-9` comes again, `info` and `end`, all well. With percent 0 the second one is dropped, because the first one's failure ended with it.

**Why this example?** The ID is the same, but the state belongs to one request, not to one ID.

### Brute force

Read the whole log afterwards and cut it into requests. The rules become easy to see, but the store has then been paid for every line already.

### Optimal

Keep a dictionary of held lines and a set of failed IDs. Each new line answers a few questions in a fixed order: no ID, already failed, an error now, the end now. Whatever ends is removed from both. Each line is held once and leaves once.

## Writing The Solution

Make one `Keeper`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case, and O(h log h) for closing with h lines held and the extra space is O(h).

Common mistake: Dropping `debug` lines at the door because they are cheap to miss. They are the only ones that explain the error two lines later.

**Decide for the whole request, when its story is over.**
