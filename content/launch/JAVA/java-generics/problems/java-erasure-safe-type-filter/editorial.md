## Problem

**How can a generic shelf check types and build real arrays when Java erases `T`?**

```text
Input               Output
4                   BC
add comic moti 20   B
add book gita 90    Book[] 2 moti:20* gita:90
all B               Book[] 2 moti:20* gita:90
all B
```

A comic is a book, so both the `Book` shelf and the `Comic` shelf keep it, while the plain book goes to the `Book` shelf only. The two `all B` lines are equal because each call gives a fresh array.

## Understand The Problem

- A comic belongs on two shelves at once.
- `null` belongs on none.
- The program stores each result in a typed variable such as `Book[]`.

> **Note:** the program writes `null` into every array it gets back.

## Coming Up With The Solution

### Example 1: one object, several shelves

Offer the note `puja` to the four shelves. `Book.class.isInstance("puja")` is false, so is the comic one. `String.class.isInstance("puja")` is true, so it is cast and stored there. The `Integer` shelf refuses it. The line printed is `W`.

**Why this example?** one test on the class token gives four different answers for the same object.

### Brute force

Keep a list per shelf, test with `isInstance` and build a new typed array at every `all`. With at most 2000 operations this is fast enough.

### Optimal

Store the token given to the constructor. `offer` returns false when `type.isInstance(item)` is false, which also covers `null`; otherwise it adds `type.cast(item)`. `toArray` creates an array with `Array.newInstance(type, size)` and copies the list into it. The array really is a `Book[]` or `String[]`, so the caller's assignment works.

## Writing The Solution

Make one `Shelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: returning `(T[]) list.toArray()`. It compiles with a warning, but the array is an `Object[]`, and the caller gets a `ClassCastException`.

**When you need the type at run time, pass its class.**
