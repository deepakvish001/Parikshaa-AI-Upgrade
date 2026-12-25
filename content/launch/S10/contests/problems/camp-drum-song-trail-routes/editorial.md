## Problem

**Count the routes along the first L letters of a huge rewritten string, for several L.**

```text
Input     Output
2 2 3 3   5
ab        3
a         1
6
a 1 1
a 1 2
a 2 2
b 1 1
b 2 1
b 2 2
4
3
2
```

The song is abaab. Its first 2, 3 and 4 beats give 1, 3 and 5 routes to camp 2, printed in the order asked.

## Understand The Problem

- Every beat forces one step along a path of its kind.
- Parallel paths are counted separately.
- L can be far too large to walk beat by beat.

> **Note:** The tables must be multiplied in the order of the beats.

## Coming Up With The Solution

### Example 1: a song of five beats

With a → ab and b → a, the level 3 song of a is the level 2 song of a and then the level 2 song of b, that is aba and ab. For L = 4 the whole part aba fits. One beat is left, so we go down into ab and take its first letter.

**Why this example?** It shows how a prefix breaks into a few whole smaller songs.

### Brute force

Writing the song and walking it costs L steps, and L reaches 10^18.

### Optimal

Let the table of a piece count routes from every start camp to every end camp. Pieces in a row multiply in order. For each letter and level the table is the product of the tables of its word one level down, and the length is the sum, capped just above 10^18. To answer L, keep only the row vector of camp 1. Look at the parts of the current word from the left: if a part fits in the beats left, multiply the vector by its table. If not, open it and repeat one level down.

## Writing The Solution

Read the input, call `countRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:camp-drum-song-trail-routes-run]]

The time complexity is O(K · k · n³ + q · K · n²) and the extra space is O(K · k · n²).

Common mistake: letting the lengths overflow, or multiplying in the wrong order.

**A rewriting rule turns a huge product into a small table of products.**
