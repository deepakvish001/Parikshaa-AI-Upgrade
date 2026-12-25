## Problem

**For every room, which clothes went out more often than they came back, listed by how many are missing?**

```text
Input       Output
5           3: towel=2
G 3 sock    5: shirt=1
G 3 towel
G 3 towel
R 3 sock
G 5 shirt
```

Room 3 gave a sock and two towels and got only the sock. Room 5 gave one shirt and got nothing.

## Understand The Problem

- Each line is one piece of one item of one room.
- A returned piece counts only for its own room.
- A room with nothing missing is not printed at all.

> **Note:** this joins three ideas: group by room, subtract counts, order by count.

## Coming Up With The Solution

### Example 1: an extra cap

Let room 2 give `cap`, `belt`, `belt` and receive `cap`, `cap`. Given has cap 1 and belt 2; returned has cap 2. Given minus returned leaves belt 2, and cap would be -1, so it is dropped. The room is listed with belt only. If belt had also come back twice, the result would be empty and the room left out.

**Why this example?** it shows both an ignored extra piece and the rule about empty rooms.

### Brute force

For every room and item, walk through all lines and count the given and returned ones. With 20000 lines and thousands of different pairs this is far too slow.

### Optimal

Keep `given` and `back` as `defaultdict(Counter)`, so each room gets its own counter when first seen. One pass fills them. For each room that gave something, `given[room] - back[room]` keeps only positive counts, in the order the room first gave the items. `most_common()` sorts by count and keeps that order for ties.

## Writing The Solution

Read the input, call `missing_clothes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + d log d) and the extra space is O(d).

Common mistake: storing a room even when the subtraction gives an empty counter, so an empty line is printed for it.

**Group first, then let Counter do the arithmetic for each group.**
