## Problem

**How do we write a bus for any event type that stays correct while its listeners change the lists?**

```text
Input                 Output
2 5                   yes
sub w sweets 1        ok
once w sweets 2       no
sub w sweets 1        2 1=jalebi !2=jalebi
pub w sweets jalebi   1 1=ladoo
pub w sweets ladoo
```

Stall 1 subscribes, stall 2 adds a one-time listener and the second `sub` of stall 1 is refused. So `jalebi` reaches two listeners and `ladoo` only one.

## Understand The Problem

- The type `E` belongs to the whole bus, so a word bus accepts only words.
- `Listener<? super E>` lets a `Listener<Object>` join any bus.
- Who is called is decided when `publish` starts.

> **Note:** each `once` and `relay` creates a new object, so it is never a duplicate.

## Coming Up With The Solution

### Example 1: a listener that leaves in the middle

Let a topic hold a `once` listener A and then stall 2. A message arrives. We copy the list, `[A, 2]`, and walk the copy. A is called and removes itself from the real list, which becomes `[2]`. The copy still holds both, so stall 2 is called next. The answer is 2.

**Why this example?** without the copy, removing A would move stall 2 to the first place and the loop would step over it.

### Brute force

Keep a list per topic and copy it at each publish. A list never gets very long here, and at most 2000 operations happen, so this plain way is already fast enough.

### Optimal

Keep a `HashMap` from topic to `List<Listener<? super E>>`. `subscribe` checks `contains` before adding. `unsubscribe` returns what `remove` returns. `publish` makes `new ArrayList<>(list)`, calls every listener in it and returns the size of the copy. A listener that subscribes or leaves changes only the original, so the loop is not disturbed.

## Writing The Solution

Make one `Bus`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * L) and the extra space is O(L).

Common mistake: looping over the real list; a for-each throws `ConcurrentModificationException` in many cases, and an index loop silently skips listeners.

**Deliver to a snapshot, change the original.**
