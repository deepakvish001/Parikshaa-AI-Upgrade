## Problem

**How does a class number its objects and count those alive, copies included?**

```text
Input      Output
3 5        1
new 1 40   2
copy 1 2   3 40 3
peek 1     1
drop 2     1 3
stats
```

Parcel 1 is made and copied as 2. `peek` passes by value, so a third parcel exists during the call, then dies. After dropping slot 2, one parcel is alive and three numbers are used.

## Understand The Problem

- A static member belongs to the class, one for all objects.
- Passing by value runs the copy constructor.

> **Note:** the temporary copy of `peek` uses up a number for good.

## Coming Up With The Solution

### Example 1: a number that is not reused

Make a parcel (number 1), copy it (number 2), drop the first, make another. The new one is number 3, although only two are alive.

**Why this example?** the live count is 2 here, so it cannot be the source of the next number.

### Brute force

Keep two counters outside the class and change them in the program at every command. It works, but each copy you forget to count makes them wrong.

### Optimal

A `static` total gives `++total` as the id in both constructors. A `static` live count goes up there and down in the destructor. Static member functions read them with no object: `Parcel::alive()`.

## Writing The Solution

Make one `Parcel`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(m).

Common mistake: leaving the copy constructor to the compiler, which copies the id and skips both counts.

**If a class counts its objects, the copy constructor must count too.**
