## Problem

**Let one agent at a time work on an order, and stop one that comes back too late.**

```text
Input
2
{"lasts": 5, "events": [["take", "R-88", "delivery", 0], ["take", "R-88", "pickup", 2], ["save", "R-88", 1, 4], ["leave", "R-88", 1], ["take", "R-88", "pickup", 4], ["save", "R-88", 2, 5]]}
{"lasts": 5, "events": [["save", "R-90", 1, 0]]}

Output
[1, null, true, 2, true]
[false]
```

In case 1 the first agent gives the order back, so number 2 is given at once. In sample 2 a save with number 1 comes at minute 9, after number 2 was given at minute 5. That old plan must not be written.

## Understand The Problem

- The end makes sure that a dead agent does not block an order for ever.
- The number makes sure that a sleeping one does no harm when it wakes.
- `leave` carries the number too, for the same reason.

> **Note:** The check belongs into the system that holds the order. An agent that only asks itself "is my claim still good?" can fall asleep right after asking.

## Coming Up With The Solution

### Example 1: a claim of 6 minutes and a model that thinks for 8

Taken at 0, over at 6. Nobody else asks. The save at 8 is allowed, and the claim runs until 14. A pickup agent that asks at 13 gets nothing, and at 14 it gets number 2.

**Why this example?** Late and harmful are two different things.

### Brute force

Keep the history and search it backwards for the last claim. It is right, and slower with every event.

### Optimal

Keep one record for each order: number, agent, end, left. `take` compares the time with the end and gives a new number when the claim is over. `save` and `leave` compare the number. Success in `take` and `save` moves the end.

## Writing The Solution

Make one `Claims`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call and the extra space is O(orders).

Common mistake: Trusting the time alone. Two machines never have quite the same clock, and between the check and the write minutes can pass.

**The time says who may take over, the number says who may still write.**
