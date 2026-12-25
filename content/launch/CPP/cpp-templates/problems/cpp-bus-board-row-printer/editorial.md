## Problem

**Which template prints any list of items into a stream with a separator between them?**

```text
Input              Output
3                  1:3 [agra - 12 - B
3 dash agra 12 B   ]
0 comma            2:0 [
2 bar 7 depot      ]
                   3:2 [7|depot
                   ]
```

Row 1 has a word, a number and a letter, joined by two dashes. Row 2 is empty. Row 3 joins a number and a word with a bar.

## Understand The Problem

- The items of one call have different types, so each needs its own `<<`.
- The count of separators is one less than the count of items, and never negative.
- Everything goes into `out`, not into `cout`.

> **Note:** the newline is written even when there is nothing before it.

## Coming Up With The Solution

### Example 1: three items

Call it with `"/"` and the items 4, `x`, 9. The first item finds `first` true: nothing is added before 4. The second writes `/x`, the third `/9`. Then the newline follows, and the function returns 3.

**Why this example?** the flag changes after the first item, so the separator appears only between neighbours.

### Brute force

Write a `printRow` for every list of types the program uses. There are six lists here, and a new kind of row needs a seventh copy.

### Optimal

Take `const Ts&... items`. Make a small generic lambda that writes the separator when something came before, then the item. The fold `(one(items), ...)` calls it for every item from left to right, and does nothing for an empty pack. `sizeof...(items)` is the count.

## Writing The Solution

Read the input, call `printRow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(1).

Common mistake: writing the separator after every item, which leaves one extra at the end of each row.

**A separator belongs between items, so write it before all but the first.**
