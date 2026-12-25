## Problem

**After flips of whole blocks, find the k-th accession number that is on the shelf.**

```text
Input   Output
10 6    7
1 3 6   5
2 3     10
1 5 8   -1
2 3
2 6
2 7
```

Books 3 to 6 leave, so the third book on the shelf is 7. Flipping 5 to 8 brings 5 and 6 back and sends 7 and 8 out. Now the third book is 5, the sixth is 10, and there is no seventh.

## Understand The Problem

- A flip changes every book in the block, whatever its state.
- The count k is over the books that are on the shelf now.
- n can be a billion, so one flag per book is impossible.

> **Note:** Two flips of the same block cancel each other.

## Coming Up With The Solution

### Example 1: a shelf of eight books

Flip 1 to 4, then flip 3 to 3. The first flip covers the whole left half, so that node is marked and holds 0 books. The second goes below it: the leaf for book 3 flips to 0 books. The half now holds 3 books by its children, and its own mark turns that into 4 - 3 = 1. That one book is number 3.

**Why this example?** It shows that a marked parent reverses what its children say, without moving the mark down.

### Brute force

One flag per book cannot even start for n of a billion. Keeping a list of uniform pieces works, but every event walks all pieces, which is quadratic.

### Optimal

Every event names only two borders, so most of the line stays in large uniform blocks. Build the tree over 1 to n and create a child only when a flip needs to enter it. Each node stores how many of its books are on the shelf, counting its own mark and the marks below, not those above. A flip that covers a node toggles the mark and replaces the count by length minus count. A parent is rebuilt as the sum of its children, reversed if it is marked. To find the k-th book, walk down keeping the parity of marks passed; if it is odd, the left child's count is its length minus its stored count. A missing child has every book on the shelf before the parity.

## Writing The Solution

Read the input, call `kthOnShelf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kth-book-on-shelf-after-block-run]]

The time complexity is O(q log n) and the extra space is O(q log n).

Common mistake: rebuilding a parent from its children and losing its mark.

**A flip is its own inverse, so a mark can stay where it is and only its parity has to travel.**
