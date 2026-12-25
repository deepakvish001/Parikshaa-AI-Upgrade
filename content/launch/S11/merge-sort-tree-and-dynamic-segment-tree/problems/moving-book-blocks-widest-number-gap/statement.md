A university library keeps `n` old books in `s` store rooms, numbered `1` to `s`. Every book has its own accession number, and no two books have the same one.

The staff tidy the rooms in moves. A move `u v a b` takes **every** book of room `u` whose accession number is from `a` to `b` (both included) and puts it in room `v`. It may take no book at all, or all of them.

A catalogue clerk cares about holes. Write the numbers of the books in one room in increasing order. The **gap** of the room is the largest difference between two neighbouring numbers in this list. A room with fewer than two books has gap `0`.

**After every move, find the gap of room `u` and the gap of room `v`.**

Write the function `widestGaps(s, books, moves)` (in Python and C: `widest_gaps`). Here `books` holds pairs `(room, number)` and `moves` holds `(u, v, a, b)`. It returns one pair of gaps for every move, in order.
