## Problem

**How do you turn a carelessly typed list of names into one clean line?**

```text
Input                         Output
2                             Rohit > Gill > Virat Kohli | last: Virat Kohli
Rohit,  Gill ,Virat   Kohli   NONE
 , ,
```

The pieces of the first note are `Rohit`, `Gill` with spaces and `Virat Kohli` with three spaces inside; cleaned, they are joined by ` > `.

## Understand The Problem

- Commas separate players, spaces separate words of one name.
- A piece that holds only spaces is not a player.

> **Note:** clean first, then decide whether a name is empty.

## Coming Up With The Solution

### Example 1: a note with a gap

Take the note ` Jadeja ,, Ashwin  R `. Splitting at commas gives three pieces; the middle one is empty. Each is cut at spaces and its empty strings are dropped, giving `Jadeja`, an empty name and `Ashwin R`. The empty name goes. The result is `Jadeja > Ashwin R | last: Ashwin R`.

**Why this example?** it has spaces at the ends, a double space inside and an empty piece.

### Brute force

Walk through the note once. Build a word letter by letter, add it to the current name at a space, and close the name at a comma. It works, but the last word and last name need extra care.

### Optimal

`split(",")` gives the pieces. Each piece is split at single spaces, the empty strings are filtered out and the words are joined by one space. Then empty names are filtered out. `join(" > ")` puts the arrow only between names, and `at(-1)` reads the last element without using the length.

## Writing The Solution

Read the input, call `battingOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(total length).

Common mistake: using only `trim()` on each name, which leaves the double space inside `Virat  Kohli`.

**Split, clean the pieces, filter, join.**
