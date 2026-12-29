## Problem

**Empty the queue so that no single message can hold it up and no good message is lost.**

```text
Input
1
{"max_tries": 3, "messages": [{"id": "m1", "truck": "GA-03", "temp": -18}, {"id": "m2", "truck": "KL-08", "temp": "-1x8"}, {"id": "m3", "truck": "GA-03", "temp": -17}, {"id": "m4", "truck": "KL-08", "temp": -15}], "plays": {"m2": ["Unreadable"], "m4": ["Busy", "ok"]}}

Output
{"calls": 5, "dead": [{"message": {"id": "m2", "temp": "-1x8", "truck": "KL-08"}, "reason": "Unreadable", "tries": 1}], "done": ["m1", "m3", "m4"], "left": []}
```

In sample 1, m2 is put aside after one call, with its text, its tries and its reason. m3 and m4 are not held up by it.

## Understand The Problem

- `Unreadable` is about the message, `Down` is about the service. The first goes aside, the second stops the work.
- The dead letter holds the message untouched, so that it can be sent through again after a mend.
- `tries` counts only the tries of this message.

> **Note:** Look at the dead letters each morning, and send an alarm when their number jumps. A list that nobody reads is only a slower way to lose messages.

## Coming Up With The Solution

### Example 1: a post office counter with three letters

At most 2 tries. Letter 1 has no address: aside. Letter 2: the lane is flooded, to the back. Letter 3 is delivered. Letter 2 again, still flooded, second try: aside, with the reason. If the whole post van had broken down, all letters would simply have waited.

**Why this example?** It has one message of each kind, and the last sentence shows why an outage is different.

### Brute force

Work in rounds: go through all waiting messages, collect those that may work later, and go through them again. It gives the same order, because the back of the queue is the next round.

### Optimal

One loop is enough. Take from the left, add one to the tries of this `id`, and call. Four branches decide: finished, aside, back to the front and stop, or to the back. After `max_tries` the last branch puts the message aside too, so the loop must end.

## Writing The Solution

Read the input, call `drain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) per case, for c calls of handle and the extra space is O(n).

Common mistake: One `except Exception` for everything. When the map service is away for ten minutes, all good messages of those minutes end among the dead letters.

**Ask first whose fault it is, the message's or the service's.**
