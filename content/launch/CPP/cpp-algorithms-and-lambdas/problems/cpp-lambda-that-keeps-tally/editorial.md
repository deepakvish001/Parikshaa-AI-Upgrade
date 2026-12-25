## Problem

**Which lambda adds into the caller's total, remembers the bonus of its birth and counts its own balls?**

```text
Input   Output
5 2     6 1
H 1 4   6
B 5     14 2
H 1 6   15 1
H 2 1   18
E 3
```

The first four adds 4 and the bonus 2, so the total is 6. The bonus then becomes 5, but the scorer in slot 1 still holds 2: its six makes the total 14, and that is its second ball.

## Understand The Problem

- `total` belongs to the program: every scorer must change the very same variable.
- `bonus` may change later; a scorer keeps the value it saw when it was made.
- The count belongs to one scorer, and a copy takes it along.

> **Note:** a copy of a lambda copies everything it captured by value.

## Coming Up With The Solution

### Example 1: two batters and a bonus change

Start with bonus 3. Make a scorer: it stores 3. Change the bonus to 8. The scorer takes a four, so the total grows by 7, not by 12, and the call returns 1. A second scorer made now stores 8, so its four adds 12 and also returns 1, because it has its own count.

**Why this example?** the two scorers see the same total but different bonuses and counts.

### Brute force

The program could keep arrays of bonuses and counts beside the slots and update them itself. It works, but every copy and every new batter needs care, and the data of one scorer lies scattered.

### Optimal

A lambda is an object. What it captures are its members. `&total` stores a reference, so each call changes the caller's variable. `bonus` without `&` stores a copy taken at creation. `balls = 0` creates a new member inside the lambda. By default a lambda may not change its copies, so it needs `mutable`. Copying the lambda copies the reference, the bonus and the count.

## Writing The Solution

Read the input, call `makeScorer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: using a `static` variable for the count. A static local is one variable for all lambdas made by that line, so the batters share a count.

**Capture by reference what must be shared, and by value what must be remembered.**
