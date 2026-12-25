## Problem

**Which classes give an AC coach two boards of the same name and keep the total of charges?**

```text
Input    Output
2 5      10 15 10 15
C 10     99 15 99 15
A 10 5   25
s 2      10 10 10 10
r 2 99
s 2
t
s 1
```

The AC coach is built with `10` and extra `5`, so its boards read 10 and 15. After the reprint they read 99 and 15. The charge is still 15, and with the plain coach's 10 the total is 25.

## Understand The Problem

- One object of `AcCoach` really holds two variables called `rate`.
- `c.rate` and `a.rate` can differ although `c` and `a` are the same object.

> **Note:** a method is looked up in the object, a field in the declared type.

## Coming Up With The Solution

### Example 1: one coach, two names for it

Take `A 20 4`. Through a `Coach` variable the field is 20, through an `AcCoach` variable it is 24. After `a 1 50` the second reads 50 and the first still 20. `printed()` is written in `Coach`, so its `rate` means the first one.

**Why this example?** the same letters `rate` mean different storage in different classes.

### Brute force

For every `t` call `charged()` on all coaches. That is 30000 calls for each of up to 60000 lines, far too slow.

### Optimal

Declare the second field in `AcCoach` and override only `charged()`. In `Train` keep a running sum: add `charged()` when a coach is added, and around a change add the new charge minus the old one. A pattern `get(i) instanceof AcCoach a` finds the AC board.

## Writing The Solution

Make one `Train`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: writing `super.rate = rate + extra`, or overriding `printed()`, as if a field were overridden like a method.

**Methods are overridden, fields are only hidden.**
