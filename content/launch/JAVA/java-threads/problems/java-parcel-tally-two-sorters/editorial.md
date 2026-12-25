## Problem

**How do two threads add to one shared map without losing a parcel?**

```text
Input           Output
2               5 7
agra 5 pune 7   8 7
pune 1 agra 2   agra 7
                pune 8
```

The first pair makes agra `5` and pune `7`. The second pair adds to both, so agra becomes `7` and pune `8`.

## Understand The Problem

- The two parcels of a pair are added by two threads that run at the same time.
- A city may be new for both of them at once.

> **Note:** a thread-safe map makes each single call safe, not two calls in a row.

## Coming Up With The Solution

### Example 1: the same city from both sorters

Say goa is at `10` and the sorters bring `4` and `6`. With `get` then `put`, both read `10`; one writes `14`, the other `16`, and the last write stays. The answer is wrong either way. With `merge`, one thread updates the entry to `14` while the other waits for that entry, then adds to `14` and gets `20`.

**Why this example?** it shows that the loss happens between two calls that are each safe.

### Brute force

Put a lock on the map around the read and the write. No parcel is lost, but all cities share one lock, so a sorter booking pune waits for a sorter booking agra.

### Optimal

`ConcurrentHashMap.merge(key, value, function)` stores `value` when the key is absent. Otherwise it replaces the old value with `function(old, value)`. The whole step is atomic for that key, so no other thread can slip in. With `Integer::sum` the function is just addition, and the new-city case needs no `if`.

## Writing The Solution

Read the input, call `addParcel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: checking `containsKey` first and calling `put` for a new city; both threads can see the city missing and one parcel disappears.

**When the new value depends on the old one, ask the map to do it in one call.**
