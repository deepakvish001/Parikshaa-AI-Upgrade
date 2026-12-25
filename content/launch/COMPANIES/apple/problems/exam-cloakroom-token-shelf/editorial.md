## Problem

**Run a cloakroom of C shelves with time limits and print one line for each command.**

```text
Input             Output
2 6               OK
PUT 1 11 500 10   OK
PUT 2 22 600 10   500
GET 5 11          OUT 22
PUT 6 33 700 10   NONE
GET 7 22          1
COUNT 15
```

Tokens 11 and 22 fill both shelves. The GET at time 5 moves the end of token 11 from 11 to 15. So token 22, ending at 12, ends first and leaves when 33 arrives.

## Understand The Problem

- A bag is gone at its end time, not after it.
- Only GET and a replacing PUT change the end of a stored bag.
- The bag to throw out is chosen by end time first and by last use second.

> **Note:** This is not the usual least-recently-used store: a bag used long ago stays when its end time is far.

## Coming Up With The Solution

### Example 1: ties and a restart

With 2 shelves, put token 4 and then token 9 at time 0, both for 6 seconds. A GET of token 4 at time 0 keeps its end at 6 but makes it the newer use. A PUT of token 2 must throw out one of two bags ending at 6, so token 9 leaves.

**Why this example?** The end times are equal, so only the last use decides.

### Brute force

Keep a dictionary and look at every bag for each command. With 20000 shelves and up to 60000 commands this is hundreds of millions of steps. Scanning only at COUNT and at a PUT into a full room is still too slow when almost every PUT finds the room full.

### Optimal

A map gives each token its end time, last use, bag and `d`. A min-heap holds `(end, use, token)`. Storing or restarting pushes a new entry and leaves the old one. An entry is valid only if the map still has that token with the same use number. Before each command pop valid entries whose end is at most `t`. When a shelf is needed, the first valid entry is the bag to throw out. Each entry is pushed and popped once.

## Writing The Solution

Make one `Cloakroom`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:exam-cloakroom-token-shelf-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: forgetting to skip old entries, which throws out a bag that was just renewed.

**When an order changes often, push a new entry and check the old ones late.**
