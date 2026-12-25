## Problem

**How do you do the work of `new` with your own function?**

```text
Input            Output
3                1 104 0 2
make 1 2 4 100   1 104 7 2
tag 1 7
show 1
```

The ticket object is made with `Ticket.prototype`, then `Ticket` fills it. Changing the prototype's `tag` later is visible through the old ticket.

## Understand The Problem

- The new object is linked to the prototype, not a copy of it.
- A returned primitive is ignored; a returned object or function wins.

> **Note:** `null` is not an object here, although `typeof null` says so.

## Coming Up With The Solution

### Example 1: a stamp and a guide

`myNew(Stamp, 4)` creates an object, and `Stamp` stores 4 in it and returns the number 5. A number is not an object, so the stamp object is returned. `myNew(Guide, 3)` also creates an object, but `Guide` returns a function, so the function is the result and the object is dropped.

**Why this example?** the two cases take opposite branches of the last step.

### Brute force

Predict each line from the rules of every kind. It matches the numbers but does not work for a new constructor.

### Optimal

`Object.create(Ctor.prototype)` makes the linked empty object. `Ctor.apply(obj, args)` runs the constructor with it as `this`. Then test the result: it must not be `null`, and its `typeof` must be `"object"` or `"function"`. Arrays pass this test. In that case give back the result, else `obj`. Because the link is live, later changes of the prototype are seen.

## Writing The Solution

Read the input, call `myNew`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total arguments) and the extra space is O(records).

Common mistake: writing `return result || obj`, which hands back a number or a string that `new` would ignore.

**Link, call, then keep the returned value only if it is an object.**
