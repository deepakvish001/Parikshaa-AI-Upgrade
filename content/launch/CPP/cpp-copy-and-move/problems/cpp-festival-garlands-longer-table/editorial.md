## Problem

**Which class is moved, not copied, when its vector grows?**

```text
Input   Output
5       0 1
1 2 7   0 1
1 3 9   0 2
3       0 1
4 0     3 9 9
6 0     1 9 0
```

Both pushes move a temporary into the row, one move each. The forced growth moves the two garlands, and erasing place 0 moves one garland down.

## Understand The Problem

- Every operation counts itself, so a hidden copy is printed.
- A forced `reserve` relocates every element once.

> **Note:** `noexcept` changes nothing in what your function does; it changes what the vector is willing to call.

## Coming Up With The Solution

### Example 1: one growth

A row holds three garlands and the table must grow. The vector makes new storage and builds the three garlands there. If your move constructor is `noexcept`, it calls it three times: copies 0, moves 3. If not, a throw in the middle would leave half the garlands emptied, so the vector copies them all: copies 3, moves 0.

**Why this example?** one keyword changes the whole line.

### Brute force

Copy the flowers in the move constructor. The counts look right, but 1000 garlands of 2000 flowers, relocated 1000 times, are billions of numbers.

### Optimal

Write all five functions. The two moves take the pointer, empty the source and are `noexcept`. Erasing shifts the later garlands down with move assignment, so it is needed too.

## Writing The Solution

Make one `Garland`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n * len).

Common mistake: a move constructor without `noexcept`. Everything works and pushes are moved, but growth silently copies.

**Always mark your move operations `noexcept`.**
