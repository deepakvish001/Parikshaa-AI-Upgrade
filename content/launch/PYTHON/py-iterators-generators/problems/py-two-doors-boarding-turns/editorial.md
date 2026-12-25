## Problem

**In what order do the passengers of two gates reach the platform?**

```text
Input              Output
2 1                11 12 21 13 14 22 15
5 11 12 13 14 15
2 21 22
```

Tickets 11 and 12 come first, then 21, then 13 and 14, then 22. The next main turn takes 15 and finds nobody else there. The side gate is also empty, so nothing more is added.

## Understand The Problem

- `a` and `b` are the largest number of people in one turn, not an exact need.
- After one gate is empty, no more turns are counted.

> **Note:** a gate can run out in the middle of its turn.

## Coming Up With The Solution

### Example 1: a short side gate

Take `a = 1`, `b = 2`, main gate 4, 5, 6 and side gate 9. Main gives 4. Side gives 9, and its second `next` raises `StopIteration`. So everything left at the main gate, 5 and 6, is added.

**Why this example?** the person 9 was taken in a turn that did not finish, and he must still be counted.

### Brute force

Turn both iterators into lists and cut slices in turn. It is correct and short, but it stores both queues first and needs positions that an iterator already keeps for you.

### Optimal

Go round the two gates for ever. In a turn, call `next` up to `size` times and append each ticket at once. The first `StopIteration` means this gate is finished: `extend` the answer with the other iterator, which hands over all it still has, and return. If both are empty, `extend` adds nothing.

## Writing The Solution

Read the input, call `merge_gates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m + s) and the extra space is O(m + s).

Common mistake: building the whole turn as `[next(gate) for _ in range(size)]`. When it raises, the list is never made, and the people already taken are lost.

**Save each item the moment `next` gives it.**
