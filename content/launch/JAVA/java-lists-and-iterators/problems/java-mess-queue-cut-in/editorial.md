## Problem

**How do you keep a queue where a student may also step into a named place?**

```text
Input      Output
5          neha
J amit     amit ravi om
J ravi
C 1 neha
S
C 3 om
```

`amit` and `ravi` join, `neha` steps in front of both and is served. `om` asks for place 3, one past the last student, so he stands last.

## Understand The Problem

- Places in the statement start at `1`, list indexes start at `0`.
- A place past the end means the end of the line.
- `serve` on an empty line returns `-` and changes nothing.

> **Note:** an `ArrayList` moves the later names by itself; you do not shift them.

## Coming Up With The Solution

### Example 1: stepping in before the last one

The line is `a b`. `C 2 z` means `z` must be number 2. The index is `2 - 1 = 1`, so `line.add(1, "z")` gives `a z b`: `b` moved one step back. Now `C 7 y` asks for index 6, but the size is 3, so we use 3 and get `a z b y`.

**Why this example?** it shows a place inside the line and a place beyond it, the two cases that behave differently.

### Brute force

Build a new list from the part before the place, the new name and the part after it. It is correct, and with at most 2000 operations it is fast enough, but it copies the whole line every time.

### Optimal

`ArrayList` already has `add(index, item)`. Turn the place into an index by taking one away, and if that is larger than `size()`, use `size()`, because `add` throws an exception for a larger index. For `serve`, check `isEmpty()` first, then `remove(0)` returns the front name and moves the rest forward.

## Writing The Solution

Make one `MessQueue`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * q) and the extra space is O(q).

Common mistake: passing `place - 1` without the check, so a large place crashes the program.

**`add(index, item)` inserts, and the index can be at most the size.**
