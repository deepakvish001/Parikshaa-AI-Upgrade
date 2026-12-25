## Problem

**How can a board swap in a new catalogue edition so that readers never wait and never see a half built one?**

```text
Input           Output
2               true 2 2 6 6
2 2 5 1 0 0     false 2 2 6 6
1 3 4 4 4 0 0   kept
                2 2 6 6
                2 2 6 6
```

Edition 2 is stored on the empty board. Edition 1 has a smaller number, so `publish` returns `false` and the board still shows edition 2.

## Understand The Problem

- A reader may arrive between any two calls of `copiesOf`.
- An edition that was handed out is a promise: its numbers stay.
- A rival may finish first, so "am I newer?" is asked at the end.

> **Note:** `volatile` makes the newest reference visible; it does not make "compare, then store" one step.

## Coming Up With The Solution

### Example 1: a rival in the middle

The board holds edition 3. Thread A starts edition 4 with two shelves and reads the first count. Thread B builds edition 6 and stores it. A reads the second count, wraps both in an object and takes the lock. 4 is not greater than 6, so A returns `false`. Every reader saw 3 or 6, never a part of 4.

**Why this example?** a check made before the build would have said yes and thrown edition 6 away.

### Brute force

Make `publish` and `current` synchronized. Nothing half built can be seen, but every reader waits as long as the slowest build takes, which the task forbids.

### Optimal

Read all counts into a local array. Build one object whose fields are all `final`, with its own copy of the array and the total worked out in the constructor. Then, inside a short `synchronized` block, compare its number with the board and store the reference in a `volatile` field. `current()` just returns that field.

## Writing The Solution

Make one `Board`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total shelves) and the extra space is O(total shelves).

Common mistake: putting the object on the board and filling it later, or reusing the old array to save memory.

**Finish the object first, show it second, and never touch it again.**
