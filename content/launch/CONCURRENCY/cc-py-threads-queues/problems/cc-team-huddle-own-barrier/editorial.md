## Problem

**How do you build a barrier that can be used again and again, and also be broken and repaired?**

```text
Input   Output
1 3     0 2
3       1 0 1:0 2:1 3:2
a 1 2   0 1
a 1 1
a 1 1
```

Size is 3. The first two sleep. The third calls `on_full`, ends the round and wakes them, so all three leave with their places. The fourth player waits alone in a new round.

## Understand The Problem

- A step can release more than one full round at once.
- `-1` means the player's round never happened.
- `abort` lasts until `reset`; `reset` alone only throws away the half-filled round.

> **Note:** the place is decided on arrival and must not be read again after waking.

## Coming Up With The Solution

### Example 1: a fast player of the next round

Size 2, three players arrive together. Player 1 sleeps. Player 2 fills the round and wakes player 1. Before player 1 runs, player 3 arrives, so the count is 1 again. Player 1 looks at its own round object, sees it is done and leaves.

**Why this example?** a test of the count would have sent player 1 back to sleep.

### Brute force

A list of waiting players per huddle, without threads, gives the expected lines. It cannot show the trap, because a list never wakes late.

### Optimal

Each round is a small object with `done` and `ok`. `arrive` reads its round and place under the condition. The last player calls `on_full`, marks the round good, puts a fresh object in its place, sets the count to 0 and calls `notify_all`. Everyone else loops on `mine.done`. `abort` and `reset` end the round the same way with `ok` false; only the `broken` flag differs, and only newcomers read it.

## Writing The Solution

Make one `Huddle`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * size) and the extra space is O(h * size).

Common mistake: reading a shared field after waking, such as the count or the broken flag, which by then describes a different moment.

**A sleeper should ask about its own round and nothing else.**
