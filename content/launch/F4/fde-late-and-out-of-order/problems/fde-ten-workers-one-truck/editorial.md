## Problem

**Give free workers the oldest message that does not overtake another one of the same truck.**

```text
Input                                                                          Output
1                                                                              {"end": 7, "starts": [[0, 1], [0, 2], [5, 3]]}
{"workers": 2, "messages": [[0, "A", 5, 0], [0, "B", 3, 0], [0, "A", 2, 0]]}
```

At second 3 a worker is free in sample 1, and still nothing starts. Message 3 would overtake message 1, which is of the same truck and not finished.

## Understand The Problem

- The order matters only inside one truck. Between trucks any order is right, and the smallest `id` first is fair.
- A truck is locked from `next()` until `done` or `failed`.
- A failed message goes to the front of its own line, since the later ones build on it.

> **Note:** Real queues do this by a key: each message carries the truck's number, and one key is never with two workers. So the speed is limited by the busiest truck; more workers do not help it.

## Coming Up With The Solution

### Example 1: counters at a bank and families in the hall

Two counters. Family A has slips 1 and 3, family B slip 2, family C slip 4. Slips 1 and 2 are called. B is finished first. Slip 3 has to wait for its own family, so slip 4 goes.

**Why this example?** It shows a younger slip going first, and why this is fair.

### Brute force

Look through the waiting list from the front and skip every truck that is with a worker. With one truck of 20,000 waiting messages each look passes all of them, again and again.

### Optimal

Only the front of a line can be next. So give each truck a line, and keep the trucks that are free and have a line in a heap by the front `id`. A truck enters the heap at three moments: a first message comes, one is done, one has failed. It leaves in `next()`.

## Writing The Solution

Make one `Dispatcher`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log m) for each call, for m trucks and the extra space is O(n).

Common mistake: Fixing the order with a lock only. Two workers then wait for the same truck, and nobody knows which of them goes first.

**Run different trucks side by side, and each truck in single file.**
