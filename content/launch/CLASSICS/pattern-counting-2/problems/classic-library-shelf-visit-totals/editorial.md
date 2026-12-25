## Problem

**Find the total visits of every place and of every place that contains it.**

```text
Input             Output
3                 10 books
2 books           3 books.english
5 books.hindi     5 books.hindi
3 books.english
```

The first line gives 2 to `books`. The second gives 5 to `books.hindi` and to `books`. The third gives 3 to `books.english` and to `books`. So `books` has 10.

## Understand The Problem

- A prefix counts only when it ends just before a dot or at the end of the name.
- `art` does not contain `artificial`, though the letters match.
- A place without a line of its own is still printed if something lies inside it.

> **Note:** Totals can reach 2·10^10, so a 32-bit integer is not enough.

## Coming Up With The Solution

### Example 1: two racks and one repeated name

Lines are `4 sci.bio`, `1 sci` and `2 sci.bio`. After the first, `sci` is 4 and `sci.bio` is 4. The second makes `sci` 5. The third makes `sci` 7 and `sci.bio` 6.

**Why this example?** It has a repeated name and a parent that also has its own line, the two places where setting a value instead of adding goes wrong.

### Brute force

Collect all places. For each one, read every line again and add the lines that are that place or start with that place and a dot. With about 30000 places and 2000 lines this is 60 million comparisons of strings, much more work than needed.

### Optimal

Each line knows all the places it affects: its prefixes at the dots. A name of 30 characters has at most 15 of them. Add the visits to each prefix in a hash map, then sort the keys and print. Each line is read once.

## Writing The Solution

Read the input, call `visitTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-library-shelf-visit-to-run]]

The time complexity is O(n · L + P · L · log P), L is the name length and the extra space is O(P · L).

Common mistake: writing `total[name] = visits` for the full name. Any visits it had already collected as a parent disappear.

**When one record counts for many levels, add it to every prefix as you read it.**
