## Problem

**Move the cards of every ring k seats, odd rings clockwise and even rings anticlockwise.**

```text
Input     Output
2 4 1     5 1 2 3
1 2 3 4   6 7 8 4
5 6 7 8
```

The 2 by 4 grid has one ring of 8 seats. One clockwise step gives the rows 5 1 2 3 and 6 7 8 4.

## Understand The Problem

- `grid[r][c]` is the card in row `r` and seat `c`.
- `k` is the number of whistles, up to a billion.
- Both sides are even, so every ring has at least four seats.

> **Note:** The direction depends only on the ring's number, not on its size.

## Coming Up With The Solution

### Example 1: a small ring turned many times

A 2 by 2 ring read clockwise is 1, 2, 4, 3. With k = 9 the shift is 9 mod 4 = 1, so it becomes 3, 1, 2, 4. Put back in the seats, the rows are 3 1 and 4 2.

**Why this example?** It shows that a large k is the same as a very small one once you reduce it by the ring length.

### Brute force

Move each ring one seat for every whistle. A billion whistles on rings of hundreds of seats is far past the time limit. Reducing k first and still moving one seat at a time costs the ring length for every ring.

### Optimal

Treat each ring separately. Walk its four sides to build the list of its seats in clockwise order. Let L be its length. In rings 1, 3, ... the card at index i goes to index `(i + k) mod L`. In rings 2, 4, ... it goes to `(i − k) mod L`, written as `(L − k mod L) mod L` in C++ and Java. Each card is read once and written once.

## Writing The Solution

Read the input, call `turnCards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:card-show-rings-turn-opposite-run]]

The time complexity is O(n · m) and the extra space is O(n + m).

Common mistake: taking a remainder of a negative number in C++ or Java and using it as an index.

**Unroll a ring into a line, shift by k mod L, and roll it back.**
