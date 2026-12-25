## Problem

**Which parts of a class run once, which run for every object, and when?**

```text
Input        Output
3            periods 8
periods      gate opens
open         room 1: desks set
teach ravi   room 1: waiting for teacher
             room 2: desks set
             room 2: ravi takes charge
```

`periods` is a constant, so the class is not started. The first `open` starts the class, prints the gate line, then the two lines of room `1`. The second object prints only its own two lines.

## Understand The Problem

- `gate opens` appears at most once in the whole run.
- Every object prints its desk line before its constructor line.
- `notice` can be the very first use, and then no object exists.

> **Note:** a constant written as `static final int` with a plain number is copied into the code that reads it.

## Coming Up With The Solution

### Example 1: notice before any room

Suppose the commands are `notice`, then `teach kabir`. The call of `notice` is the first use, so the static block prints `gate opens`, then the method prints `0` rooms. Next the object is made: the instance block counts it and prints the desk line, then the constructor with a name prints that kabir takes charge.

**Why this example?** it shows that the static block belongs to the class and not to the first object.

### Brute force

A static flag tested in every constructor and method works, but each new method needs the same test, and one forgotten test gives a wrong log.

### Optimal

A `static { }` block is run by Java once, when the class is first really used: an object is made or a static method is called. A plain `{ }` block is copied by Java into every constructor, ahead of its own lines, so shared setup is written once. There the counter goes up and the object stores its number in a `final` field. The constant `PERIODS` is known when the program is compiled, so reading it does not start the class at all.

## Writing The Solution

Make one `Classroom`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: declaring `PERIODS` without `final`. It then becomes a normal static field, and reading it starts the class.

**Static once per class, instance block and constructor once per object.**
