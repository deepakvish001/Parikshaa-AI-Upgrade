## Problem

**Which class numbers every object, counts the living ones and can be chained?**

```text
Input      Output
2          +#1 72
2 72 3 5   #1=80
6          -#1
           gone
           1 0
           1 0
```

`Coach(72)` is a temporary with serial 1. `add(3)` and `add(5)` both change it, so `show` prints 80. It dies when the statement ends, then `gone` is printed.

## Understand The Problem

- Every birth, plain or copy, uses one serial.
- `made` never goes down; `alive` does.

> **Note:** the temporary lives until the end of the whole statement, so the chain is safe.

## Coming Up With The Solution

### Example 1: a clone and a removal

Put a coach of 6 seats in the yard: `+#1 6`. Clone coach 1: `*#2<#1`, two alive. Remove the last one: `-#2`. Ask now and you get `2 1`: two serials used, one coach living. A new coach takes serial 3, not 2.

**Why this example?** it shows why one counter cannot do both jobs.

### Brute force

Put every live serial in a `set` and count the set by walking it for each question. The answers are right, but with twenty five thousand coaches in the yard and as many questions this is hundreds of millions of steps through a tree.

### Optimal

Keep two static integers. The first only grows and gives serials. The second goes up in both constructors and down in the destructor. `add` returns `Coach&` with `return *this;`, so the next call in the chain works on the same object. The copy constructor must be written, because the built-in one would copy the serial.

## Writing The Solution

Make one `Coach`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: returning `Coach` from `add`. The first call then hands back a copy, with a new serial and extra log lines, and the original never gets the second addition.

**Return a reference to chain, and remember that a copy is a new object with its own number.**
