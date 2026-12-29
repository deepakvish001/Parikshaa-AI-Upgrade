## Problem

**Give out one token as long as it is safe, and get the next one a little early.**

```text
Input                                                                         Output
1                                                                             {"signins": [0, 705], "tokens": ["t1", "t1", "t2", "t2"]}
{"signins": [{"takes": 5, "expires_in": 600}], "work": [300, 400, 100, 20]}
```

`t1` must be renewed from second 540 on. The ledgers begin at 5, 305, 705 and 810, so the third one gets `t2`, and one more sign-in is enough for the night.

## Understand The Problem

- `expires_in` is a length of time, not a time on the clock.
- The sign-in itself takes time, and the clock moves meanwhile.
- `signins` shows the times at which you signed in, so signing in too often is seen as well.

> **Note:** Real programs also need the 401 answer, because a token can be taken back before its time. That is the next step in this chapter.

## Coming Up With The Solution

### Example 1: a token that lives 100 seconds

The sign-in begins at 10 and takes 4. The margin is `min(60, 50)`, that is 50, so the token is good until 60. A ledger at 59 gets it; a ledger at 60 gets a new one.

**Why this example?** It shows that the 4 seconds do not matter when we count from before the call.

### Brute force

Work out before each ledger how old the last token is, how much life is left, and what its margin is. Correct, but the same sums are done again for each ledger.

### Optimal

Do the sum once, when the token comes, and remember only the time from which it is too old. Then each `get()` is one comparison. No token yet is the same case as a token that is too old.

## Writing The Solution

Make one `TokenBox`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per night and the extra space is O(1).

Common mistake: A fixed margin of 60 seconds. It works for months, until a service gives tokens of 50 seconds and the program signs in before every ledger.

**Count from before the call, and renew before the end.**
