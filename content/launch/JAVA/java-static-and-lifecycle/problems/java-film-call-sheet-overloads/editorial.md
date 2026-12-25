## Problem

**Which set of methods named `call` sends each kind of argument to the right note?**

```text
Input        Output
4            int:7
int 7        box:7
integer 7    group:2:7
list 2 3 4   int:97
char a
```

`7` as an `int` matches `call(int)` exactly, while the `Integer` matches `call(Integer)` exactly. Two numbers fit only the varargs method, and a `char` widens to `int`.

## Understand The Problem

- The type written in the calling code decides the method, not the value.
- A varargs method is tried only when no other method fits.

> **Note:** an `int[]` is passed straight into the `int...` parameter.

## Coming Up With The Solution

### Example 1: a `short` and a `Long`

A `short` of value 4 finds no `call(short)`, so Java widens it and takes `call(int)`: `int:4`. A `Long` object of value 4 has no method of its own. Unboxing would be needed for `call(long)`, but `call(Object)` fits without it, so the note is `obj:4`.

**Why this example?** the same number gives two notes only because the types differ.

### Brute force

Write a separate method for `byte`, `short` and `char` too. It works, but the copies are many and add nothing.

### Optimal

Think in three rounds. Round one allows exact matches, widening and parent types. Round two adds boxing and unboxing. Round three adds varargs. With `call(int)`, `call(long)`, `call(Integer)`, `call(Object)` and `call(int...)` every argument here finds its place in round one, except the lists of zero or many values. Add the group in a `long`.

## Writing The Solution

Make one `CallSheet`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total) and the extra space is O(1).

Common mistake: expecting an `Integer` to reach `call(int)` when a `call(Object)` exists; it goes to `call(Object)`.

**Widening comes before boxing, and varargs comes last.**
