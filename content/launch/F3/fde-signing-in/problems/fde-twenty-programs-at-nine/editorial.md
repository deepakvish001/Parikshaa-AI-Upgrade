## Problem

**Let all programs share one token and one running sign-in.**

```text
Input
1
{"drops": [4], "signins": [{"takes": 3, "ok": true}], "programs": [{"at": 0, "takes": 2}, {"at": 5, "takes": 2}]}

Output
{"programs": [[200, 2], [200, 12]], "signins": 1}
```

In sample 1 only one program is ever refused, so any way of signing in works. The trouble needs two at once, as in sample 2.

## Understand The Problem

- `refused` tells which token the program had, not that the desk's token is bad.
- A program may be refused long after the renewal.
- An error is a result too, and it is shared like a token.

> **Note:** The same shape helps wherever many ask for one slow thing: a price list, a file, an exchange rate.

## Coming Up With The Solution

### Example 1: programs A and B, refused at second 1 and second 9

A comes with `t0`. The desk holds `t0`, so it starts a sign-in, which gives `t1` at 4. B comes with `t0` at 9. The desk holds `t1`, which is another token, so B gets it at once.

**Why this example?** Without the comparison B would sign in again and end the token that A is using.

### Brute force

Play the whole morning as a list of events with a flag and a list of waiting programs. That is a good check, but a real desk cannot see the events before they come.

### Optimal

Keep the running sign-in as a task. Whoever finds no task and no usable token creates it, and everybody awaits it. asyncio gives each of them the same result or the same error. The task takes itself away at its end.

## Writing The Solution

Make one `TokenDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p) per case, beside the driver's clock and the extra space is O(1).

Common mistake: A lock alone. After a success it works, because the next in line sees the new token. After a failure each one in the line tries again, twenty times.

**Share the work that is running, not only its result.**
