## Problem

**How can a view of an object refuse bad writes and deletes while reads stay as they are?**

```text
Input               Output
2 6                 ok
weight 1 5000 200   RangeError
stamps 0 10 2       ReferenceError
set weight 750      750
set stamps 11       TypeError
set color 3         2
get weight          weight=750 stamps=2
drop stamps
get stamps
```

750 lies between 1 and 5000, so it is stored in the slip. 11 is too high for `stamps`, `color` is in no rule, and the delete is refused, so `stamps` is still 2.

## Understand The Problem

- The view and the slip are one set of data, not two copies.
- The order of the three checks decides which error is printed.

> **Note:** reads need no code at all, because a proxy forwards what it does not trap.

## Coming Up With The Solution

### Example 1: a name that rules only inherits

Take one field `fee` from 0 to 9. Write `view.constructor = 3`. The trap receives the name `constructor`. `"constructor" in rules` is true, because every object inherits it, so a check with `in` would go on. `Object.hasOwn(rules, "constructor")` is false, so we throw a `ReferenceError`.

**Why this example?** a name that looks harmless can pass a check written with `in`.

### Brute force

Build a new object with a getter and a setter for every field in the rules. Known fields are checked, but `view.color = 3` creates a new property on the wrapper without calling anything of yours, and a delete removes a setter.

### Optimal

A `Proxy` sits between the caller and the slip. Its `set` trap runs for every name, known or not. Check that the name is an own key of `rules`, then `Number.isInteger`, then the two limits. A good write goes on with `Reflect.set`, whose result is returned as the answer of the trap. The `deleteProperty` trap only throws. There is no `get` trap, so reads show the slip as it is now.

## Writing The Solution

Read the input, call `guardSlip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: wrapping a copy of the slip; then the direct writes of the back office never show in the view.

**A proxy guards the door, and the object behind it stays the only copy.**
