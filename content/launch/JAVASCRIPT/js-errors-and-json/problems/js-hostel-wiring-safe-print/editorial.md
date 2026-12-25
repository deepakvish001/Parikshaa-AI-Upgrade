## Problem

**How do you write JSON for objects that point back to their parents?**

```text
Input                   Output
2                       {"room":12,"floor":{"first":"[Circular]","lift":"[Missing]"}}
o 2 room n12 floor @1
o 2 first @0 lift u
```

In sample 1 the floor holds the root again while the root is still being written, so that place prints `[Circular]`; `lift` prints `[Missing]`.

## Understand The Problem

- `JSON.stringify` throws a `TypeError` on a cycle.
- Seeing an object twice is fine if the two places are not inside each other.
- `undefined` is normally dropped from objects and written as `null` in arrays.

> **Note:** the check needs the current path, not the whole history.

## Coming Up With The Solution

### Example 1: two students sharing one room

Root holds `a` and `b`, both the same room. While writing `a`, the path is root, room. Before `b`, the holder is root, so the room is popped. Then `b` does not find the room on the path and writes it again in full.

**Why this example?** it shows why a list of everything seen gives the wrong answer.

### Brute force

Write your own recursion with a list of parents and build the string by hand. It is correct but repeats all the quoting rules of JSON.

### Optimal

Use a replacer and keep an array `path`. The holder `this` is the deepest open object, so pop until it is on top. If `value` is already in `path`, return the text `[Circular]`; otherwise push it. Return `[Missing]` for `undefined`. Make `path` inside the function, so that a second call starts clean.

## Writing The Solution

Read the input, call `safeStringify`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(size * depth) and the extra space is O(depth).

Common mistake: a `WeakSet` of visited objects, which marks a shared room as circular.

**A cycle is about the path, so keep the path and nothing more.**
