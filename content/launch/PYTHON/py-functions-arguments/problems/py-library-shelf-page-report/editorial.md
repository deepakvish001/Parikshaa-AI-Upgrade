## Problem

**How do you write a function that accepts any number of values, and how do you pass a list to it?**

```text
Input                Output
2                    maths 3 430 250
maths 3 100 250 80   poetry 0 0 0
poetry 0             ALL 3 430 250
```

The maths line calls `shelf_report("maths", 100, 250, 80)`, giving 3 books, 430 pages and 250. The poetry call has no pages at all, so every number is 0.

## Understand The Problem

- The number of books changes from call to call and can be 0.
- `combined` receives several lists, one per shelf.

> **Note:** inside the function `pages` is a tuple, whatever the caller spread into it.

## Coming Up With The Solution

### Example 1: two small shelves together

Let the shelves be `[10, 20]` and `[5]`. `combined` receives them as a tuple of two lists. Extending an empty list with each gives 10, 20, 5. The call `shelf_report("ALL", *everything)` is the same as `shelf_report("ALL", 10, 20, 5)`, so the answer is 3 books, 35 pages, thickest 20.

**Why this example?** it shows both uses of the star, collecting and spreading.

### Brute force

You could repeat the counting code inside `combined` with two loops. The cost is the same, one look at each book, but now two places must agree about the empty case and any later change must be made twice.

### Optimal

`*pages` in the header collects all remaining arguments into a tuple, so `len`, `sum` and `max` work on it. `max` of nothing is an error, so give it `default=0`. For all shelves, build one new list, then spread it with a star into the same function. A new list leaves the caller's shelves untouched.

## Writing The Solution

Read the input, call `shelf_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total books) and the extra space is O(total books).

Common mistake: passing the list without the star, so the function sees one argument that is a list.

**One star collects in a definition and spreads in a call.**
