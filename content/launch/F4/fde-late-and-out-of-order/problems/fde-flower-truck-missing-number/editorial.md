## Problem

**Show numbered messages in order, wait for a missing one, ask once, and go on without it in the end.**

```text
Input
1
{"wait": 5, "give_up": 20, "events": [[0, 1], [10, 3], [12], [15], [18, 2], [20, 4]]}

Output
{"asked": [[15, [2]]], "shown": [[0, [1]], [18, [2, 3]], [20, [4]]]}
```

In sample 1 number 3 is held at 10, because 2 is missing. The box is asked at 15, 2 comes at 18, and both are shown together.

## Understand The Problem

- Each missing number has its own clock. It starts when a higher number shows the hole.
- Asking starts a second clock. `give_up` is the time the box gets for its answer.
- A skipped number that comes later is ignored, because the story has gone on.

> **Note:** In a real system the skipped numbers go into a log. If one truck skips every day, its box or its modem needs a visit, and the log is the proof.

## Coming Up With The Solution

### Example 1: pages of a letter pushed under the door one by one

Wait 5, give up 10. Page 1 at 0, page 3 at 2. Page 2 is missing since 2. At 7 you call out for it. At 17 you read page 3 without it. If page 2 comes at 20, you put it away.

**Why this example?** The three times 2, 7 and 17 are the whole method.

### Brute force

With the whole day known, work out for each number when it came, was missed, asked for and skipped. It is shown when it and all smaller numbers are settled. A good check, but a live screen cannot look ahead.

### Optimal

Keep the next number, the highest seen, the held set, and two dicts with times. A new message can only open holes above the highest number so far. A tick first skips, then asks, then shows. Each number goes through these places once.

## Writing The Solution

Make one `InOrder`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) per case in all for the numbers, and a look at the missing ones at each tick and the extra space is O(m).

Common mistake: Starting the wait again with every message. A truck that sends each second never reaches the limit, and the screen stands still, which was the complaint.

**A hole has its own clock: first patience, then a question, then an end.**
