## Problem

**Spare the tills the long wait while the courier is down, and find out with one call when it is back.**

```text
Input
1
{"limit": 2, "rest": 20, "calls": [[0, 5, 0], [6, 5, 500], [12, 1, 200], [31, 1, 200], [33, 1, 200]]}

Output
{"refused": [2], "waited": 12}
```

The breaker opens at second 11, when the second failure is known, not at 6 when that call began. Its rest of 20 ends at 31, and the call at 31 may already be the trial.

## Understand The Problem

- The breaker learns only from results, so calls that are under way are not stopped.
- A `404` is a bad answer for the till but good news about the courier.
- After a failed trial call one failure is enough to open again, whatever `limit` is.

> **Note:** "Closed" for "calls flow" surprises most people, also customers. Think of the wire: a closed circuit carries current. When you talk to the shop, say "calls are stopped" and not "the breaker is open".

## Coming Up With The Solution

### Example 1: one slow call from better times

`limit` 1, `rest` 5. Call 0 fails at 2 and the breaker opens. Call 2 is the trial at 7. At 10 call 1 fails, let out at 1. It is ignored; the trial answers well at 13 and the breaker closes.

**Why this example?** Without the rule about old news the breaker would open again at 10, while a good answer is on its way.

### Brute force

Write everything into a diary and read it again for every ask. With 2000 calls under way that is up to two million looks, and the breaker stands in front of every price.

### Optimal

Keep the state, the failures in a row, the second of the last opening and how often the breaker has opened. `ask` stores that number with the call. `result` first compares it: another number means old news. Then a good result closes, and a failure counts or, when half-open, opens at once.

## Writing The Solution

Make one `Breaker`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for each ask and result and the extra space is O(n).

Common mistake: Closing on any good result. A call that began before the trouble ends well in the middle of it, and all twelve tills rush out again.

**Before you believe a result, ask from which time it comes.**
