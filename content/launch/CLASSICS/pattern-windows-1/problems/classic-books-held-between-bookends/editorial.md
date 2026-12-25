## Problem

**For each part of the shelf, count the books that have a bookend on both sides inside that part.**

```text
Input       Output
9 3         3
b|bb|b|bb   2
1 9         0
1 5
7 9
```

The shelf b|bb|b|bb has bookends at places 2, 5 and 7. Between the first and the last of them lie the books at places 3, 4 and 6, so the first answer is 3.

## Understand The Problem

- Each check looks at places `l` to `r` only.
- Bookends outside the part do not count.
- A part with fewer than two bookends holds nothing.

> **Note:** Which bookends hold one book does not matter. The first and the last bookend of the part are enough.

## Coming Up With The Solution

### Example 1: cut off books at both ends

Take the shelf bb|bbb|b and check places 2 to 7. The bookends inside are at places 3 and 7. The books at places 4, 5 and 6 are held, and the book at place 2 is not. The answer is 3.

**Why this example?** It shows that books before the first bookend of the part are dropped, even if the part is long.

### Brute force

For every check walk over its places and collect books between bookends. With 60000 checks of 60000 places that is about 3.6 billion steps.

### Optimal

Count books in a prefix array. Walk once from the left to store the last bookend at or before each place, and once from the right to store the next one. For a check, take the next bookend from `l` and the last bookend up to `r`. If the first is before the last, subtract the two book counts.

## Writing The Solution

Read the input, call `countHeld`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-books-held-between-boo-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: subtracting without checking that the first bookend comes before the last one. A part with no bookend then gives a negative number.

**Shrink every range to its outer markers, and a prefix count does the rest.**
