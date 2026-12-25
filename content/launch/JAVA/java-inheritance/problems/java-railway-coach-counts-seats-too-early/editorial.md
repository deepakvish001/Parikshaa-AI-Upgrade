## Problem

**Which classes record the seat count during the parent constructor and keep track of the change since then?**

```text
Input    Output
3 4      40 40
C 10     0 62
S 10 2   50 47
H 10 3   59
s 1
s 2
s 3
g
```

The plain coach records 40. The sleeper is asked while `side` and `berths` are 0, so it records 0, yet holds 62 later. The chair car records 50 and then has 47. The gain is 0 plus 62 minus 3, which is 59.

## Understand The Problem

- `first` is whatever `capacity()` answered too early; it is not the true capacity.
- `gained()` can be negative, when seats were removed.

> **Note:** `rows` is safe, because `Coach` set it before the call.

## Coming Up With The Solution

### Example 1: a sleeper being built

Build `S 3 1`. `new` sets every field to 0. `SleeperCoach` calls `super(3)`. `Coach` stores `rows = 3` and calls `capacity()`, which is the sleeper's: 3 times 0 plus 0. So `first` is 0. Only then `side` becomes 6, and `berths` becomes 1; the capacity is now 19.

**Why this example?** the method of the child ran before the child's own fields were set.

### Brute force

For every `g` visit every coach and add the differences. That is 30000 coaches for each of up to 60000 lines.

### Optimal

Write the constructor exactly as asked: set `rows`, then call `capacity()`. Keep `side` a normal field. In `Yard` keep a sum: add `capacity() - first` when a coach arrives, and on a change add the new capacity minus the old.

## Writing The Solution

Make one `Yard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: declaring `side` as `final int side = 6`, which turns it into a constant that is visible from the start.

**Never expect a child's field inside the parent's constructor.**
