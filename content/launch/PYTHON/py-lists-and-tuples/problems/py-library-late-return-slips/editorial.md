## Problem

**Which books with a return slip came back late, and by how many days?**

```text
Input              Output
3 3                2
gita atlas maths   1 gita 3
13 12 20           3 maths 5
10 12 15
```

In sample 1 the three differences are 3, 0 and 5, so books 1 and 3 are reported.

## Understand The Problem

- Items at the same place in the three lists belong to one book.
- The slip list can be shorter than the others.

> **Note:** the register counts from 1.

## Coming Up With The Solution

### Example 1: a repeated title

Titles `code code code`, due days `4 4 4`, slips `6 3`. `zip` gives only two triples. The first has `6 > 4`, so `(1, "code", 2)` is kept. The second came early. The third book has no slip and never appears.

**Why this example?** the title cannot tell the books apart, only the position can.

### Brute force

Loop over `range(len(returned))` and read all three lists by index. It works, but it is easy to loop over the longest list by mistake and step past the end of the slips.

### Optimal

`zip(titles, due, returned)` hands out one triple per place and stops when the shortest list ends, which is exactly the rule about missing slips. `enumerate(..., 1)` adds a running number that starts at 1. Unpack both in the `for` line, compare the return day with the due day, and append a tuple when it is larger. One pass is enough.

## Writing The Solution

Read the input, call `late_books`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: finding the number with `titles.index(title)`. It always points at the first copy of a title.

**Let `zip` pair the items and `enumerate` count them.**
