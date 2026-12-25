## Problem

**How do you give each kit exactly one owner, and pass it on without copying it?**

```text
Input    Output
3 4      50 50 1
1 1 50   -1 50 1
2 1 2    -1 50 1
2 1 2    -1 -1 1
3 2
```

Kit 50 moves from seat 1 to seat 2. The next shift finds seat 1 empty and does nothing. Taking it out only changes its owner, so one kit is still alive.

## Understand The Problem

- `Kit::alive` shows kits that were destroyed too late, too early or made twice.
- A kit in the repair box is alive although no seat shows it.

> **Note:** a shift from an empty seat must not destroy anything.

## Coming Up With The Solution

### Example 1: one full seat on another

Seat 1 has kit 3 and seat 2 has kit 4. Shift 1 to 2: kit 4 loses its owner and is destroyed, seat 2 owns kit 3, seat 1 is empty. One kit is alive.

**Why this example?** it shows that moving onto a full owner destroys what was there.

### Brute force

Keep raw `Kit*` in an array and write `delete` before every overwrite. It works while you remember every place, and one forgotten `delete` leaks a kit.

### Optimal

A `vector<unique_ptr<Kit>>` with `n + 1` slots does the bookkeeping. `make_unique` puts a new kit and destroys the old one. `std::move` passes the kit on and leaves the source empty. `takeOut` returns the moved pointer, so the caller becomes the owner. Only the empty `from` needs a test, because moving an empty pointer would still destroy the target's kit.

## Writing The Solution

Make one `LabBench`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: moving from an empty seat onto a full one and losing the kit there.

**One owner: you do not copy it, you move it.**
