## Problem

**Which two classes print Java's true order of loading and building?**

```text
Input    Output
3        load Tent
made     made 0
tent     block Tent
shared   show 1
         end Tent 1
         shared 1
```

In sample 1 only `Tent` is ever needed. The field `made` belongs to `Tent`, even when it is named through `LightTent`.

## Understand The Problem

- Static blocks run once, the first time the class is needed.
- Every `new` runs the instance block again.

> **Note:** a `static final` number written as a literal is copied into the caller by the compiler.

## Coming Up With The Solution

### Example 1: a light tent made first

Run `light 3` on a fresh start. `Tent` loads, then `LightTent`. The `Tent` block runs and its constructor calls `show()`, which is the child's version: `show 1 0 4 0`. After `end Tent 1` the child's fields are filled in order, so `tie` is printed, then the block, then the constructor line with `3`.

**Why this example?** it shows both the override and the empty fields at the same time.

### Brute force

Print the log yourself with flags for loaded classes and fixed zeros. It can be done, but every special rule must be remembered by hand.

### Optimal

Declare things as listed. Java loads the parent, then the child, then runs the parent part of the object, and only then the child's field values and instance block in textual order, then the rest of the child's constructor. A constant such as `final int hooks = 4` is read as the literal 4 everywhere.

## Writing The Solution

Make one `LightTent`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: expecting `show()` inside the parent constructor to print the real `bulbs` and `ropes`.

**Do not call overridable methods from a constructor in real code.**
