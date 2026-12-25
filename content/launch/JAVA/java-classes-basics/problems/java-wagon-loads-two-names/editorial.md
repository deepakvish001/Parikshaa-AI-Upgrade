## Problem

**Which methods change the caller's wagons, and which must make a new one?**

```text
Input   Output
2 3     9 5 9 5
5 9     12 12
1 1 2   5 0 2
2 1 3   12 5
3 2     12 0
```

The first swap changes two shared objects, so `train` and `register` both show 9 and 5. After the empty copy of wagon 2, `register[2]` is a new object with load 0, while `train[2]` still holds 5.

## Understand The Problem

- An array of objects holds references, so two arrays can name one object.
- A method receives a copy of each reference.
- The program assigns the result of `emptyCopy` to `register` only.

> **Note:** swapping a wagon with itself must leave its load alone.

## Coming Up With The Solution

### Example 1: the swap that does nothing

Let `x` name a wagon with load 2 and `y` one with load 7. Inside a method, the parameters `a` and `b` start as copies of `x` and `y`. If the method does `a = b`, only `a` moves to the second wagon; `x` still names the first. If it instead writes `a.load = 7`, it goes through the reference to the first wagon, and `x.load` is now 7.

**Why this example?** it shows the difference between moving a name and changing an object.

### Brute force

Keep two arrays of numbers and a flag per position saying whether the two entries are still one wagon; copy the number across after every change while the flag is set. It works, but it rebuilds by hand what references already do.

### Optimal

In `swapLoads`, save `a.load` in a local variable, then write both fields. This also works when `a` and `b` are one object. `add` writes the field of `w`. `emptyCopy` returns `new Wagon(w.number, 0)` and writes nothing into `w`. Every operation takes constant time.

## Writing The Solution

Make one `Yard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + n) and the extra space is O(n + q).

Common mistake: writing `Wagon held = a; a = b; b = held;` which changes nothing outside the method.

**Java can change the object you pass, never the variable you pass it from.**
