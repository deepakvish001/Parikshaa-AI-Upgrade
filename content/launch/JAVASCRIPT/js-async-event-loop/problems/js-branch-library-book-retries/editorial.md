## Problem

**How do you try a slow or busy service a few times without waiting for ever?**

```text
Input                  Output
2 3 10 5               ok 103 at 38 ; asks 0,8,28 ; cancels 2 ; timers 0
busy 3 never 0 ok 10   fail gone at 4 ; asks 0 ; cancels - ; timers 0
gone 4 ok 1 ok 1
```

In request 1 the first attempt fails at 3, so the pause of 5 ends at 8. The second is silent and is cancelled at 18. The pause is now 10, and the third answer arrives exactly at the limit. Request 2 learns that the book is gone and stops.

## Understand The Problem

- `limit` is for one attempt; the pauses are not part of it.
- `gone` is permanent; `busy` and silence are worth another try.

> **Note:** an old attempt may still answer later, and nothing may change then.

## Coming Up With The Solution

### Example 1: two busy answers

Three tries, gap 4. Busy at time 2: wait 4, ask at 6. Busy at 8: wait 8, ask at 16. An answer at 17 ends the request. Had that one been busy too, the request would fail at 17 with no more waiting.

**Why this example?** the pause grows, and there is none after the last attempt.

### Brute force

Working the times out by hand, attempt by attempt, shows what the log should be, but it cannot run against a real service, where nobody knows the delay in advance.

### Optimal

Loop over the attempts. For each, call `ask(k)` and build a promise that, after `limit`, calls `cancel()` and rejects with `late`. Race the two and `await` the race inside `try`. A success returns from the function, and `finally` still clears the timer. A failure is remembered; `gone` or the last attempt leaves the loop, otherwise await a pause of `gap * k` made from the same clock. After the loop, throw the remembered error.

## Writing The Solution

Read the input, call `askWithRetry`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * tries) and the extra space is O(1).

Common mistake: forgetting to clear the limit timer. The result looks right, but the old timer later cancels a request that already succeeded.

**Every attempt gets its own deadline, and only failures worth repeating are repeated.**
