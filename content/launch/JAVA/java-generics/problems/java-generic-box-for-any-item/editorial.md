## Problem

**How can one class hold a name in one object and a number in another?**

```text
Input         Output
5             ok
1 put ladoo   ok
2 put 40      full
1 put barfi   ladoo
1 take        40
2 look        1 1
```

The first `put` on each box succeeds. Box 1 is full when barfi arrives, so `full` is printed and `take` gives ladoo.

## Understand The Problem

- `null` from `look` or `take` is printed as `empty`.
- `filled` counts only the successful puts of that one box.

> **Note:** a price of `0` is a real item, not an empty box.

## Coming Up With The Solution

### Example 1: a box used twice

Make a `Box<Integer>`. `put(8)` stores 8 and returns true. `put(9)` returns false and 8 stays. `take()` gives 8 and empties the box. `put(9)` now succeeds, so `filled()` is 2.

**Why this example?** the refused put did not count and did not replace anything.

### Brute force

Write `NameBox` with a `String` field and `PriceBox` with an `Integer` field. Both work, but every fix must be made twice, and a third kind of item needs a third class.

### Optimal

Declare `class Box<T>`. Inside it, `T` stands for the type the caller chooses, so the field is `private T item` and the methods take and return `T`. The counter is an ordinary `int` field, one per object. `take` saves the item in a local variable before clearing the field.

## Writing The Solution

Make one `Box`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: making a field `static`: then both boxes share it, although their type arguments differ.

**A type parameter is a blank for the type, filled in by whoever makes the object.**
