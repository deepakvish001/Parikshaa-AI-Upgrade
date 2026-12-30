## Problem

**Apply each message once to the balances, whatever moment the worker dies.**

```text
Input                       Output
9                           asha 6 ravi 4 refused 1
msg d1 1 add asha 10        asha 5 ravi 5 refused 1
msg d2 1 give asha ravi 4
msg d1 2 give ravi asha 9
work b1
show
msg d2 1 give asha ravi 4
msg d2 2 give asha ravi 1
work
show
```

The crash comes before the first save, so nothing is known of message 0 and the next worker does it as if new. The later repeat has a new offset, but its number shows that it is old.

## Understand The Problem

- A worker that dies leaves only the store behind. What is not there has not happened.
- The offset says how far the log is done. It guards against our own crashes.
- The last number of a desk guards against the desk, which may write a message twice.

> **Note:** No promise of the log is needed for this. Messages may be read many times; only the save decides what counts.

## Coming Up With The Solution

### Example 1: a crash between two saves

`asha` has 10 and gives 4. Save one writes the balances 6 and 4, then the worker dies before save two writes the offset. The next worker reads the same message, finds 6, and gives 4 again: 2 and 8.

**Why this example?** Turning the two saves round is no cure. Then the offset is ahead, and the 4 coupons are never given.

### Brute force

Work out all balances from the first message at each question. That needs no offset and cannot be wrong, but after a year every question reads a year of messages.

### Optimal

Load the offset, read the message there, and collect all changes in one dict: the next offset, the desk's last number if it is not a repeat, and the two balances or the refusals. Then save once. The rule of at most 4 names is just enough for one message, and keeps you from hiding the whole log in one save.

## Writing The Solution

Make one `Worker`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per message and the extra space is O(students + desks) in the store.

Common mistake: Remembering in the worker which messages were seen. It works in each quiet test, and is empty exactly when it is needed: after the crash.

**Save the effect and the proof of it in the same moment.**
