## Problem

**In which order do parcels with three keys leave a priority queue?**

```text
Input     Output
6         2
A 2 500   1
A 1 900   3
A 2 500   left 0
S
S
S
```

Class 1 beats class 2, so parcel 2 leaves first. Parcels 1 and 3 have the same class and weight, so the stamp decides and parcel 1 leaves before parcel 3.

## Understand The Problem

- `R` does not remove a parcel; it only moves it behind every parcel that is equal to it in class and weight.
- A parcel sent back can still be next, if no other parcel has its class and a weight as small.

> **Note:** the id never changes, but the stamp does.

## Coming Up With The Solution

### Example 1: a turn in the line

Add two class 3 parcels of 40 grams, stamps 1 and 2. `R` takes parcel 1, prints it and pushes it back with stamp 3. Now parcel 2 has stamp 2, which is smaller than 3, so `S` serves parcel 2, and the next `S` serves parcel 1.

**Why this example?** the id order and the stamp order are now different.

### Brute force

Keep a list and scan all of it for the smallest class, weight and stamp at each serve. With 30000 operations this can need hundreds of millions of comparisons.

### Optimal

`priority_queue` is a max-heap for the order you give it: `comp(a, b)` true means `a` ranks below `b`. So for "smaller first" the comparisons use `>`. Compare `cls`; only when equal compare `grams`; only when equal compare `stamp`. This is a strict weak ordering: no item is after itself, and since stamps are unique there are no two items that the heap may mix up. Each operation costs O(log n).

## Writing The Solution

Make one `ServeAfter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: breaking ties by `id`. It looks the same until a parcel is sent back.

**The last key of a comparator should be one that no two items share.**
