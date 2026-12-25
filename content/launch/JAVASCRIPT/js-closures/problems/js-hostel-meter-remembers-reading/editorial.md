## Problem

**How can each room's function remember the last accepted reading?**

```text
Input    Output
2 3      30
100 40   5
1 130    20
2 45
1 150
```

Room 1 starts at `100`, so `130` gives `30`, and later `150` gives `20`. Room 2 starts at `40`, so `45` gives `5`.

## Understand The Problem

- A refused reading must not replace the old one.
- A reading equal to the old one is accepted and gives `0`.
- Rooms never share their memory.

> **Note:** the memory changes only on the accepting path.

## Coming Up With The Solution

### Example 1: a typing mistake

A room starts at `200`. The warden types `260`, so `read` returns `60` and remembers `260`. Then he types `26` by mistake. It is smaller, so `read` returns `-1` and still remembers `260`. When he types `275`, the answer is `15`, not `249`.

**Why this example?** it shows that storing the wrong reading would spoil the next bill.

### Brute force

An array of last readings indexed by room works in one step per reading. It needs the caller to pass the room number every time and lets any line of the program change the array.

### Optimal

A local variable normally disappears when its function returns. Here the returned function still uses it, so JavaScript keeps it alive. `makeMeter(start)` stores `start` in `last` and returns `read`. Each call of `read` compares the new value with `last`. A smaller value returns `-1` at once. Otherwise it computes the difference, saves the new value in `last` and returns the difference. Every call of `makeMeter` creates a new `last`, so the rooms stay separate.

## Writing The Solution

Read the input, call `makeMeter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: putting `last` outside `makeMeter`, where each new room overwrites the reading of the room before it.

**A closure is a function together with the variables it still remembers.**
