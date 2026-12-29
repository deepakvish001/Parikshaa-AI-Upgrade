## Problem

**Repeat a call only while it can help and while there is still time.**

```text
Input                                                                                                                                              Output
2                                                                                                                                                  {"status": 201, "tries": 3, "waits": [2, 4]}
{"budget": 20, "base": 2, "cap": 5, "replies": [{"status": 503, "takes": 1}, {"status": 0, "takes": 5}, {"status": 201, "takes": 1}]}              {"status": 429, "tries": 2, "waits": [30]}
{"budget": 60, "base": 1, "cap": 8, "replies": [{"status": 429, "takes": 1, "retry_after": 30}, {"status": 429, "takes": 1, "retry_after": 30}]}
```

In case 1 the waits are 2 and 4, and the last call is accepted. In case 2 a second wait of 30 would pass the budget, so 429 is returned.

## Understand The Problem

- `retry_after` is the courier's own word: it is followed even above `cap`.
- `cap` limits only the waits you work out yourself.
- The clock moves during a call too.

> **Note:** In a real client you also add a little random time to each wait, so that a thousand shops do not come back in the same second.

## Coming Up With The Solution

### Example 1: a sweet shop on a festival evening

Budget 10, base 1, cap 4. A 500 at second 1, wait 1, a 500 at second 3, wait 2, a 500 at second 6. The next wait is 4 and ends at 10, exactly the budget, so it is allowed.

**Why this example?** It shows that the limit belongs to the end of the wait and not to the beginning.

### Brute force

Work out the whole evening from the list of replies: the end of each call, then each wait, and cut where the budget is passed. It gives the right numbers, but a real client does not know the replies in advance.

### Optimal

Keep one loop. Call, and return at once if the status is final. Otherwise count the retry, take `retry_after` or the growing wait with its cap, and ask the clock whether that wait ends in time. Only then sleep. Each reply is looked at once.

## Writing The Solution

Read the input, call `book_pickup`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) per case and the extra space is O(1).

Common mistake: Checking the budget before working out the wait. The check passes at second 59 of 60, and then the code sleeps for 30 seconds more.

**Decide with the time at which the wait would end, not with the time now.**
