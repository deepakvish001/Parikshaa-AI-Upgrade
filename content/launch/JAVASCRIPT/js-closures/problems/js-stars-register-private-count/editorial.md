## Problem

**How do you give every section its own star count that nobody can overwrite?**

```text
Input   Output
2 4     1
1 1     2
1 1     1
1 2     1
2 1
```

Section 1 is added to twice, so it shows `1` and then `2`. Section 2 has its own register and shows `1`. The last remove brings section 1 back to `1`.

## Understand The Problem

- A prank can write any property of the register object, so the count must not be a property.
- Each section needs its own count.
- `remove()` at `0` changes nothing.

> **Note:** the object you return should hold functions only.

## Coming Up With The Solution

### Example 1: a prank that fails

Make one register and call `add()` three times: it returns `1`, `2`, `3`. Now someone writes `register.stars = 99`. A new property named `stars` appears on the object, but the methods never read it. They read the variable `stars` inside `makeRegister`. So `count()` still returns `3`, and `remove()` returns `2`.

**Why this example?** it shows that a property and a variable with the same name are two different things.

### Brute force

One array with a number per section gives the right numbers and costs one step per operation. But the array is open to any code in the program, so it does not protect anything.

### Optimal

A function can use the variables of the function it was written in, even after that outer function has returned. This is a closure. `makeRegister` declares `let stars = 0` and returns three methods that read and change it. No property holds the number, so there is nothing to overwrite from outside. Every call of `makeRegister` runs the declaration again, so each register gets a fresh variable of its own.

## Writing The Solution

Read the input, call `makeRegister`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: declaring the variable outside `makeRegister`; then all sections add to the same number.

**What lives in a closure can be reached only through the functions you hand out.**
