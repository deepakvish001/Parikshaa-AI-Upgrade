## Problem

**Which function exchanges two bags in the row only when the front one is heavier, and says whether it did?**

```text
Input   Output
3 2     2
9 4 6   4 6 9
1 2
2 3
```

The row is 9 4 6. The first pair has 9 in front of 4, so they change places and the row is 4 9 6. The second pair has 9 in front of 6, so they change again, giving 4 6 9. Two exchanges.

## Understand The Problem

- `i` is the front bag and `j` the back bag, so `i` may be larger than `j`.
- The count goes up only when something really changed places.

> **Note:** the function receives two bags from the row, and it must change those very bags.

## Coming Up With The Solution

### Example 1: a pair given backwards

Take weights 2 and 7 and the pair `2 1`. The front bag is bag 2 with 7, the back bag is bag 1 with 2. 7 is heavier, so the function keeps 7 in a spare variable, writes 2 into `front` and writes 7 into `back`. Because both are references, the row itself is now 7 2, and the function returns `true`.

**Why this example?** it shows that front means the first position of the pair, not the left one in the row.

### Brute force

Pass the two weights as plain `int` and hand the new values back to the caller, who writes them into the row again. It works, but every caller must remember the second step, and a forgotten line leaves the row unchanged.

### Optimal

Declare both parameters as `int&`. A reference is another name for the caller's variable, so no value is copied and every write lands in the row. Compare first, and return `false` at once if the front is not heavier. Otherwise save one value, move the other, put the saved one back and return `true`. A pair of the same bag compares equal, so nothing happens.

## Writing The Solution

Read the input, call `settleBags`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing `int front, int back`; the function then exchanges its own copies and the row stays as it was.

**To change the caller's variable, take it by reference.**
