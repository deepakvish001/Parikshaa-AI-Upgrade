## Problem

**Which class keeps a shelf from ever holding more than its width?**

```text
Input   Output
10 5    OK 1 6
1 4     OK 2 0
1 6     NO 2 0
1 1     OK 1 6
2       NO 1 6
3 3
```

Thicknesses 4 and 6 make exactly 10, which is allowed. The next book is refused. Taking the last book frees 6, and a width of 3 cannot hold the remaining 4.

## Understand The Problem

- Exact fit is allowed, and so is a resize to exactly the used space.
- Free space is the width minus the used space, so it is never negative.

> **Note:** thicknesses can be very large, so compare with `width - used` instead of adding first.

## Coming Up With The Solution

### Example 1: shrinking a shelf

Take a shelf of 20 with books of 9 and 5. The used space is 14 and 6 is free. A resize to 13 is refused. A resize to 14 works and leaves nothing free. Taking the last book gives 5 back, so 5 is free and one book stays.

**Why this example?** the same used number answers every request.

### Brute force

Keep only the list of books and add all thicknesses whenever you need the used space. It is correct, but each request walks the whole list, and 30000 books make that slow work.

### Optimal

Keep three private members: the width, the used space and a `vector` of thicknesses. `place` accepts only a positive book that is not thicker than the free space. `takeLast` subtracts the last thickness before popping it. `resize` accepts only a width of at least the used space. Methods that only read are marked `const`.

## Writing The Solution

Make one `Shelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: removing the book from the list but forgetting to reduce the used space.

**Data that must agree should change in the same method.**
