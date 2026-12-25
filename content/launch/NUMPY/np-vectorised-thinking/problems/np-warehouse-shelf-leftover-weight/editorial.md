## Problem

**For every shelf, what weight stays after its `k` heaviest parcels are removed?**

```text
Input       Output
1           2 3 9 7 8
5 1
7 3 7 3 7
4 9 4 9 4
```

Shelf 3 has weights 9 and 9, so one of them stays. Shelf 7 has 4, 4 and 4, so 8 stays.

## Understand The Problem

- Shelf numbers go up to `10^9`, so they cannot be used as array positions.
- Every shelf of the list is printed, even at weight `0`.

> **Note:** zero the taken parcels instead of deleting them.

## Coming Up With The Solution

### Example 1: two shelves woven

Parcels `(5, 2), (4, 9), (5, 6), (5, 4)` with `k = 1`. Sorted by shelf, heavy first: `(4, 9), (5, 6), (5, 4), (5, 2)`. Places inside the shelf are 0, 0, 1, 2. The kept values are 0, 0, 4, 2, so shelf 4 has 0 and shelf 5 has 6.

**Why this example?** one shelf is emptied and must still appear.

### Brute force

A dictionary of lists, each sorted and added. It is correct, but it runs a Python loop over every parcel.

### Optimal

`np.lexsort((-weight, shelf))` sorts by its last key first: by shelf, and inside a shelf by falling weight. A block starts where the shelf differs from the previous one. Repeating each start by the block size and subtracting it from `np.arange(n)` gives every parcel its place inside the shelf. Places below `k` are taken, so `np.where` turns them into `0`. `np.add.reduceat` then adds each block, and `s[starts]` names the shelves in rising order.

## Writing The Solution

Read the input, call `leftover`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: writing the lexsort keys the other way round, or filtering out taken parcels and losing empty shelves.

**Sort, find block starts, and every group question becomes an array question.**
