## Problem

**How can a special plate and a feast plate build on the plate they come from?**

```text
Input         Output
2 4           ravi+! 55 0
p anu         65
f ravi 10 5   1
show 2
base 50
serve 2
specials
```

The feast plate asks the special plate for its cost, which asks the plain plate. So 40, then plus 10, then plus 5 gives 55, and 65 once the base is 50.

## Understand The Problem

- `Plate.base` belongs to the class and may change at any time.
- A feast plate is also a special plate and also a plate.
- `serve()` is already written and calls your `cost()`.

> **Note:** `serve()` also needs `served`, which only the parent's `__init__` creates.

## Coming Up With The Solution

### Example 1: a price change in the afternoon

Take a feast plate with extra 3 and sweet 2. Its cost is 40 + 3 + 2 = 45. The mess raises the base to 60. The next call of `cost()` goes up the chain again, reads 60 and returns 65.

**Why this example?** nothing was stored, so nothing went stale.

### Brute force

Keep a list for every plate and compute the price with `if` for each kind. It is correct, but every new kind means editing every place that looks at prices and labels.

### Optimal

Each class does only its own part. `__init__` calls `super().__init__(...)` so the parent sets `name` and `served`, then stores `extra` or `sweet`. `cost()` returns `super().cost()` plus that value. `label()` returns `super().label()` plus one sign. Python looks for the method in the child first and then in the parents, so `serve()` in `Plate` calls the child's `cost()`.

## Writing The Solution

Make one `SpecialPlate`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + n) and the extra space is O(n).

Common mistake: saving the full price in `__init__`; it keeps the old base price after a change.

**A child should add to its parent, not copy it.**
