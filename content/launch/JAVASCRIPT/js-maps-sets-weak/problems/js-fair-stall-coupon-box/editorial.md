## Problem

**How do you keep a total for an object without using its name or writing on it?**

```text
Input       Output
4           5
new chaat   8
give 1 5    8
give 1 3    1
ask 1
```

Both `give` calls reach the same object, so the totals are 5, then 8.

## Understand The Problem

- Equal looking stalls are different stalls.
- A renamed stall is the same stall.

> **Note:** a copy made with `{ ...stall }` copies every property, also ones you added.

## Coming Up With The Solution

### Example 1: two chaat stalls

Make two stalls named chaat and give the first 4 coupons. A `Map` keyed by name would show 4 for the second too. Keyed by the object, the second shows 0.

**Why this example?** the name is only a label.

### Brute force

Keep a list of `[stall, total]` pairs and search with `===`, which is true only for the very same object. It is right but walks the whole list on every call.

### Optimal

A `Map` accepts any value as a key, and for objects it compares identity: two objects match only when they are one and the same. So the box is just a map from stall to total. Renaming changes a property inside the key, not which object it is. A copy is a new object, so it is not found. `size` counts the stalls served.

## Writing The Solution

Read the input, call `makeBox`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(s).

Common mistake: using `totals[stall]` on a plain object; every stall becomes the same text `[object Object]`.

**A `Map` remembers objects, not their looks.**
