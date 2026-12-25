## Problem

**How do you keep rows of different lengths that grow, disappear and change places?**

```text
Input      Output
8          9
new        no shelf
new        rack 2
put 1 4    1 7
put 2 7    1 4
put 2 9
swap 1 2
take 1
show 3
```

Shelf 1 gets 4 and shelf 2 gets 7 and 9. After the swap `take 1` returns 9. Shelf 3 does not exist, and the two shelves left hold one book each.

## Understand The Problem

- Each shelf has its own block, its length and its capacity.
- The rack is itself a growing array of those shelf structs.
- Removing a shelf shifts the later ones up.

> **Note:** the books never need to be copied when shelves move.

## Coming Up With The Solution

### Example 1: moving a whole row

Take three shelves holding `2`, `6 6` and `1`. To remove the first, free its block, then copy the second struct into place 0 and the third into place 1. Each copy moves a pointer and two numbers, so `6 6` is now shelf 1 although no book was touched. The count becomes 2.

**Why this example?** it shows that a row travels with its pointer, length and capacity.

### Brute force

Keep every array at exactly its size: each put or new allocates a fresh array and copies everything. It is right but copies far too often.

### Optimal

Grow a full array by doubling with `realloc`, both for the shelves and for the books of one shelf; `realloc(NULL, ...)` works as `malloc`, so empty shelves need no special case. Taking a book only lowers `len`. Removing frees the books and shifts structs. Swapping uses one temporary `Shelf`. To free the rack, free every shelf's books and then the shelf array.

## Writing The Solution

Read the input, call `putBook`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * q) and the extra space is O(q).

Common mistake: keeping a `Shelf *` while adding a shelf: `realloc` may move the array and the old pointer dangles.

**In a jagged array, each row knows its own block and its own length.**
