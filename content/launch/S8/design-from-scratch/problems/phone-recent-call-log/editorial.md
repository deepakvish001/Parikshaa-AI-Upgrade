## Problem

**Keep the last k calls, read the i-th newest and delete the oldest.**

```text
Input     Output
8 3       333
add 111   222
add 222   222
add 333   -1
at 1
add 444
at 3
drop
at 3
```

The log holds 111, 222, 333. The call 444 pushes out 111, so the third newest is 222. Drop removes it, and then only two calls remain.

## Understand The Problem

- `k` is the room of the log and never changes.
- `i` counts from the newest call, starting at 1.
- `drop` removes the oldest call.

> **Note:** Ask what a full log should do. Here it throws out the oldest; another design could refuse the new call.

## Coming Up With The Solution

### Example 1: a ring of three places

Take 3 places and add 10, 20, 30, 40. Places 0, 1, 2 get 10, 20, 30. Then 40 is written over 10 at place 0, and start moves to 1. The calls from old to new are now 20, 30, 40. The second newest is at (1 + 3 - 2) % 3 = 2, which holds 30.

**Why this example?** The ring has wrapped, so the order in the array is not the order of the calls.

### Brute force

Keep a plain list and remove its first element when it is too long. Every removal moves all other calls, up to 100000 of them each time.

### Optimal

Nothing has to move. Keep the array, the position `start` of the oldest call and the count `held`. A new call goes to `(start + held) % k`. If the log was not full, raise `held`; otherwise move `start` one step. To read, step `held - i` places from `start`. To drop, read `start`, move it and lower `held`.

## Writing The Solution

Make one `CallLog`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:phone-recent-call-log-run]]

The time complexity is O(1) for each operation and the extra space is O(k).

Common mistake: writing over the oldest call but forgetting to move `start`.

**A ring turns removal from the front into moving one index.**
