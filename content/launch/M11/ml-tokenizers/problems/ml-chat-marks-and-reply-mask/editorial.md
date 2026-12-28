## Problem

**Turn a chat into ids and a loss mask, keeping the newest turns that fit.**

```text
Input                          Output
1                              29
3 40                           256 258 80 111 108 105 116 101 257 256 259 80 97 114 99 101 108 63 257 256 260 73 110 32 80 117 110 101 257
S 6 80 111 108 105 116 101     00000000000000000000011111111
U 7 80 97 114 99 101 108 63
A 7 73 110 32 80 117 110 101
```

The sizes 9, 10 and 10 add up to 29, under 40, so all turns stay. The mask is 1 on the 7 bytes of the reply and its end mark.

## Understand The Problem

- The end mark of a reply is trained too: without it the model never learns to stop.
- The open reply costs 2 ids and must be paid before turns are chosen.
- The system turn stays, but it alone is not a chat.

> **Note:** If typed text could become a mark, a user could close his own turn and write a false system turn. Encoding the text alone shuts that door.

## Coming Up With The Solution

### Example 1: a chat with limit 30

The system text has 4 bytes, size 7. The open reply takes 2: 9 used. The newest question has 5 bytes, size 8: 17. The reply before it has 10 bytes, size 13: 30, still inside, but a strip may not start with a reply. Its question has 6 bytes, size 9: 39, too long. So only the newest question stays and the strip has 17 ids.

**Why this example?** Here a turn fits and still has to go.

### Brute force

Build the whole strip for every possible start. With 20,000 turns and 100,000 letters that is up to a billion steps.

### Optimal

Sizes are enough to choose. Pay for the system turn and the open reply. Walk back from the newest turn, adding sizes, and remember each user turn where the sum still fits. The last one remembered is the oldest allowed start. Then join the pieces once, with the mask beside them.

## Writing The Solution

Read the input, call `chat_ids`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B + k) and the extra space is O(B).

Common mistake: Counting characters. A Hindi letter takes 3 bytes, so the strip passes the limit without any warning.

**Marks come from the program, bytes come from people, and the two never mix.**
