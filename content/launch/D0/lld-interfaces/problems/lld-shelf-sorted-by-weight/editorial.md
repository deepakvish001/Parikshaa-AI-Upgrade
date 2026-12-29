## Problem

**Put objects of different classes in order through one small interface, and stay right when a weight changes.**

```text
Input              Output
6                  book rice soda
sack rice 2        rice
parcel book 700
crate soda 3 500
names
parcel lamp 2000
heaviest
```

The weights are 2000, 700 and 2000. The book is lightest. Rice and soda are equal, and rice was added first.

## Understand The Problem

- `grams()` hides how a weight comes about: a stored number, kilos times 1000, or bottles and a crate.
- "At this moment" means that a weight read earlier may be old.
- Ties need the order of adding, so the shelf must still have it.

> **Note:** A sort does not need things of one class. It needs one question that all of them can answer.

## Coming Up With The Solution

### Example 1: three things and a tap

Add a parcel of 800, a bucket of 500 and a parcel of 600. The order is bucket, 600, 800. Pour 300 into the bucket, so it weighs 800. The order is now 600, the first parcel, the bucket.

**Why this example?** The bucket ties with a parcel that was added before it, after it stood in front of that parcel in an earlier answer.

### Brute force

Keep a list for each class and merge the three. Every method then knows all the classes, and the bucket has no place to go.

### Optimal

`Shelf` keeps one list of `Weighed` things and only appends to it. `names()` makes a sorted copy with a stable sort, which leaves equal things in the order of the list. `heaviest()` walks the list and changes its choice only for a greater weight, so the first one wins a tie.

```text
          «interface»
            Weighed  <------------- Shelf
          name, grams    0..*       add, names, heaviest
      ^      ^      ^      ^
      |      |      |      |
   Parcel   Sack  Crate  Bucket (the program's, its weight changes)
```

## Writing The Solution

Make one `Shelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) for names, O(n) for heaviest and the extra space is O(n).

Common mistake: Sorting the shelf's own list inside `names()`. The answer looks right, but a question has now changed the shelf, and the order of adding is gone for the next tie.

**A question should leave the object as it was.**
