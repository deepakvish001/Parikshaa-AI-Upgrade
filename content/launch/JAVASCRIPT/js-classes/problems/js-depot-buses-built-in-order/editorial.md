## Problem

**In what order does a three-level class chain build itself, and what does each level see?**

```text
Input          Output
3              enter Bus
new B red 30   enter Vehicle
start 1        Vehicle #1 ready: red seats=?
tag 1          Bus fields
               Bus ready: red seats=30
               engine on
               doors closed
               #1 red seats=30
```

`Bus` writes its line, then `super` runs `Vehicle`, whose `label()` call reaches `Bus`. The seats show `?` there and 30 later.

## Understand The Problem

- `enter` lines can stand before `super`, because they do not use `this`.
- A failed build has already run all its parents.

> **Note:** a `#private` field of a child does not exist yet while the parent runs; reading it there would throw, so the values here are public.

## Coming Up With The Solution

### Example 1: a bus that fails

`new Bus("x", 0, log)` writes `enter Bus`, `enter Vehicle`, takes a serial and writes the ready line with `?`. Then the fields appear, the check throws and no `Bus ready` is written.

**Why this example?** the serial is gone although no bus exists.

### Brute force

Write three classes without `extends` and repeat all parent lines in each child. The order is then fixed by hand and each change must be made three times.

### Optimal

Call `super` in each child constructor and add only the child's part. A field such as `busFields = this.log("Bus fields")` runs exactly when `super` returns. Let `label` use `super.label()` and `this.seats ?? "?"`. In `start`, the place of `super.start()` decides what comes before and after.

## Writing The Solution

Make one `SleeperBus`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: checking the value before `super`, which hides the parent's lines and saves a serial.

**Parents first, then fields, then the child, while methods are the child's from the start.**
