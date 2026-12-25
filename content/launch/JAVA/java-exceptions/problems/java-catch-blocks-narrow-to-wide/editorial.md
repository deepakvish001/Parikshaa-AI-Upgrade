## Problem

**How do you give each family of exceptions its own reply when some families sit inside others?**

```text
Input   Output
4       done 25
0 25    bad number
1 0     bad form
3 0     no such seat
5 0
```

Code 0 returns 25, so the reply is `done 25`. Then come a number error, an argument error that is not about numbers, and an array index error, each with its own label.

## Understand The Problem

- A label belongs to a class and to all its subclasses.
- Three pairs are parent and child: number and argument, array index and index, missing file and input/output.
- `IOException` is checked, so it has to be handled here.

> **Note:** the office throws subclasses you were not told the names of.

## Coming Up With The Solution

### Example 1: a locked shelf

The office throws `LockedShelfException`, a child of `FileNotFoundException`. Java tries the blocks from the top. The number, argument and both index blocks do not fit. The `FileNotFoundException` block fits, because the thrown object is one of its subclasses. The reply is `file missing`, and the `IOException` block below is never tried.

**Why this example?** two blocks could fit, and the higher one wins.

### Brute force

Catch `Exception` and ask `instanceof` questions one after another. It works when the narrow class is asked first, but the compiler does not warn when the order is wrong.

### Optimal

Write one `catch` block per row. Java takes the first block whose class is the thrown class or one of its parents, so each child must stand above its parent. Put `RuntimeException` last, because it is the parent of all the unchecked ones listed. With separate blocks the compiler helps: a child written below its parent is an error.

## Writing The Solution

Read the input, call `serve`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: comparing class names, which misses every subclass, or testing the parent first in an `instanceof` chain, which hides the child.

**Catch from the narrowest class to the widest.**
