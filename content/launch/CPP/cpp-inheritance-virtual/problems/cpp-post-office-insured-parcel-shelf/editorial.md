## Problem

**How do two related classes clean up correctly when they are deleted through a parent pointer?**

```text
Input    Output
3        open 1 cover 0
1 7      open 2 cover 50
2 9 50   close 7
3 1      open 1 cover 50
         release 9 50
         close 9
         open 0 cover 0
```

The plain parcel leaves with one line. The insured one is still on the shelf at the end, so the final cleanup prints its two lines.

## Understand The Problem

- Every parcel is held and deleted as a `Parcel*`.
- `openParcels` counts parcels of both kinds once each.
- `coverTotal` holds only the value of insured parcels still here.

> **Note:** deleting a child through a parent pointer without a virtual destructor is undefined behaviour.

## Coming Up With The Solution

### Example 1: one insured parcel leaves

Put `Insured(5, 40)` on the shelf: the parent's constructor counts 1, then the child adds 40 to the cover. Now `delete` it through the `Parcel*`. The child's destructor runs first, takes 40 back and prints `release 5 40`. Then the parent's destructor takes the 1 back and prints `close 5`.

**Why this example?** the pointer said parcel, yet the insurance was released too.

### Brute force

Keep a flag that says what kind each parcel is, and do the cleanup by hand before every `delete`. It is easy to forget one place, and the last cleanup loop is often that place.

### Optimal

Declare the parent's destructor `virtual`. Then `delete` looks at the real object and starts with its destructor. When that ends, the parent's destructor runs by itself. So the child only returns the cover and prints its own line, and the parent only returns the count and prints `close`. Neither repeats the other's work, and `protected` lets the child read the id.

## Writing The Solution

Make one `Parcel`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * q) and the extra space is O(q).

Common mistake: counting the parcel in both constructors, or printing `close` in both destructors. The parent part already runs for every child.

**Make the destructor virtual, and let every class undo only its own work.**
