## Problem

**How can one loop get a different rule from each kind of member?**

```text
Input   Output
3 4     sports 15
1 2 3   music 15
1 5     monitor 10
2 5     music 6
3 5     46
2 3
```

The first three questions use the same five hours, yet give 15, 15 and 10 because the objects differ. The last is music with 3 hours, so 6 and no bonus. The sum is 46.

## Understand The Problem

- `all` holds `Member*`, but each pointer points to a child object.
- The kind is read once, when the object is made; afterwards no one asks for it.

> **Note:** the override must match the parent's signature exactly.

## Coming Up With The Solution

### Example 1: a music member

Take a music member and 4 hours. The pointer type is `Member*`, but the object is a `Music`. `m->credits(4)` runs `Music::credits` and gives 8 + 5 = 13. `m->club()` gives `music`. With 2 hours the same call gives 4.

**Why this example?** the choice of function is made while the program runs, from the object itself.

### Brute force

Store the kind and write an `if` chain at each question. It works, but every place that needs credits repeats the chain, and a new club means finding all of them.

### Optimal

The base declares the two functions `virtual`. Each child overrides them, with `override` written after `const` so the compiler checks the signature. Then `main` needs no knowledge of the kinds at all: `m->credits(hours)` picks the right code by itself. The base also has a virtual destructor, so deleting through `Member*` is safe.

## Writing The Solution

Make one `Member`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: leaving out `const` in a child, which makes a new function; the pointer then runs the base version and gets 0.

**Write `override` every time, and the compiler will catch a wrong signature.**
