## Problem

**How do we serve both doctors quickly while severities change and patients leave?**

```text
Input         Output
7             ravi
add ravi 5    meena
add meena 8   john
add john 5    none
gentle 4
next
next
next
```

For `gentle 4` the lowest severity of at least 4 is 5; Ravi came before John. `next` then picks severity 8, Meena. Only John remains, and after him the room is empty.

## Understand The Problem

- The queue place belongs to the patient and survives any `change`.
- `gentle` wants the smallest severity that is enough, `next` the largest there is.

> **Note:** in both calls, the earliest added wins inside one severity.

## Coming Up With The Solution

### Example 1: a change that overtakes

Add X with severity 6, then Y with 2. Change Y to 6. Sorted by severity and number, the set holds X then Y, both 6. `next` takes X. `gentle 3` then takes Y.

**Why this example?** Y reached the same severity but did not jump ahead of X.

### Brute force

Keep a list and search all of it at each call. With `70000` events this is over `1` billion checks.

### Optimal

Order a `TreeSet` by severity, then by an arrival number. The number makes every patient different, so the set never merges two. A `HashMap` from `id` finds the object for `change` and `leave`; a change is remove, edit, add. `ceiling` of a probe with severity `s` and number `-1` returns the first patient of the lowest severity that is at least `s`. For `next`, probe with the severity of `last()`.

## Writing The Solution

Make one `Triage`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: editing the severity of an object still inside the set; the tree is then in the wrong order and later searches miss entries.

**Never change what a sorted set sorts by while the element is inside.**
