## Problem

**How should `+` work for a bill so that neither side is touched?**

```text
Input           Output
3 6             ok
put 1 peda 2    ok
put 2 barfi 1   ok
put 2 peda 3    barfi x 1, peda x 5
add 1 2 3       peda x 2
show 1          cannot
plus 3 5
```

Bills 1 and 2 are added into bill 3, which gets barfi 1 and peda 5. Bill 1 still shows 2 pedas, and adding the number 5 fails.

## Understand The Problem

- The result of `+` is a separate object with its own dict.
- Equality looks at names and totals, not at the order of `put`.
- A number on the right side must end in `TypeError`.

> **Note:** this holds even when one side is empty.

## Coming Up With The Solution

### Example 1: adding an empty bill

Bill 1 has halwa 2, bill 2 is empty. `add 1 2 3` must build a third object with halwa 2. Then `put 3 halwa 1` makes bill 3 show 3, while bill 1 still shows 2. A shortcut that returns bill 1 itself would show 3 in both.

**Why this example?** an empty side is where lazy code hands back an old object.

### Brute force

Keep every bill as a list of entries and sum by name each time. With 30 names it is fine, but the class would not support `+` or `==`.

### Optimal

Each bill owns a dict from name to quantity. `__add__` first checks the type and returns `NotImplemented` for a stranger, which makes Python raise `TypeError`. Otherwise it makes a new `Bill` and calls `put` for every item of both sides, so same names add up. `__eq__` compares the two dicts, and `__str__` sorts the names.

## Writing The Solution

Make one `Bill`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * 30 log 30) and the extra space is O(k * 30).

Common mistake: merging with `{**a, **b}`, which replaces the quantity of a shared name instead of adding.

**An operator should behave as it does for numbers: a new result, old values untouched.**
