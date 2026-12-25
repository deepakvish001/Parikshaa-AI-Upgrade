## Problem

**How do you keep many rows of books when every row has its own length, and move one whole row onto another?**

```text
Input    Output
2 6      60
1 1 50   -1
1 1 60   0
1 2 70   3 70 50 60
4 1 2
3 2 3
3 1 1
```

Books 50 and 60 sit on shelf 1 and book 70 on shelf 2. The shift puts 50 and 60 after 70. Place 3 of shelf 2 is then 60, and shelf 1 has no place 1, so the answer is `-1`.

## Understand The Problem

- Shelves are numbered from `1`, but the outer vector starts at index `0`.
- Places on a shelf are also counted from `1`.
- At the end every shelf prints its size first, so an empty shelf prints `0`.

> **Note:** a shift onto the same shelf must change nothing.

## Coming Up With The Solution

### Example 1: a shift of two books

Take shelf 1 with books 4 and 8, and shelf 2 with book 5. Shifting 2 onto 1 appends 5 after 8, giving 4, 8, 5, and shelf 2 becomes empty. Taking the last book of shelf 1 removes 5 and leaves 4, 8.

**Why this example?** it shows that the moved row keeps its order and goes to the right end.

### Brute force

Keep one long list of pairs (shelf, code). Every request walks the whole list to find the books of one shelf. It is correct and simple, but each request costs as much as all books together.

### Optimal

Make a `vector<vector<int>>` with `n` empty rows. Each row is a separate vector. `push_back` and `pop_back` work at the right end, and `size` tells whether a place exists. For a shift, take references to both rows, `insert` the whole source at the end of the target and `clear` the source. Return at once when `a == b`: inserting a vector's own elements into itself is not allowed, and clearing it would lose the books.

## Writing The Solution

Read the input, call `shiftShelf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * L) and the extra space is O(n + q).

Common mistake: reading `row[c - 1]` without checking the size, or popping an empty row. Both are undefined behaviour.

**A vector of vectors is a table whose rows may all be different.**
