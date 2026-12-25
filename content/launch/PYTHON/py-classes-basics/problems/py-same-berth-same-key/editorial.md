## Problem

**How can two different `Seat` objects be treated as one key?**

```text
Input                  Output
6                      ok
book 12001 s1 5 asha   taken by asha
book 12001 S1 5 ravi   asha
who 12001 S1 5         1 1
count                  no
raw 12001 S1 5         12001/S1/5
show 12001 s1 5
```

The second booking uses `S1` but equals the first one made with `s1`, so it finds asha. Only one seat has been asked for, and a tuple is not a seat.

## Understand The Problem

- Every command builds a new object, so identity is useless.
- Case is ignored for the coach only.
- A seat compared with a tuple must be unequal.

> **Note:** the count of asked seats never goes down.

## Coming Up With The Solution

### Example 1: a cancel in other letters

Book `5 s1 2` for asha. `cancel 5 S1 2` makes a new object; its hash is that of (5, "S1", 2), the same as before, and `==` says yes, so the entry is removed. A later `who 5 s1 2` prints `free`.

**Why this example?** both hash and equality had to agree for the removal to work.

### Brute force

Keep lists of the three values and compare with every entry, up to 3000 by 3000 checks. It works but the class then gives no help to `dict` or `set`.

### Optimal

Capitalise the coach once, in `__init__`, so every later step is simple. `__eq__` returns `NotImplemented` for other types and else compares the three values. `__hash__` returns the hash of the same tuple, so equal seats land in the same place. Writing `__eq__` alone would remove the default hash and the set would raise `TypeError`.

## Writing The Solution

Make one `Seat`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: ignoring case in `__eq__` but hashing the coach as typed, so the dict never meets the equal key.

**Equal objects must always have equal hashes.**
