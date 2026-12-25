## Problem

**How can every yard command, block moves included, run in constant time?**

```text
Input     Output
2 7       1
1 1       0 0
1 1       -
1 1       2 1 3
3 2 3 2
2 1 2
5 2
8 1
```

The block 2, 3 leaves track 1 and is appended to track 2. Coach 1, now alone on track 1, is taken from there and placed behind coach 2, so track 2 reads 2 1 3.

## Understand The Problem

- The moving commands name coaches, not tracks.
- The shed is a queue: first in, first out.
- A block stays in its own order.

> **Note:** moving a block to the back of its own track is allowed and may change nothing.

## Coming Up With The Solution

### Example 1: rotating one track

Track 1 holds 7, 8, 9. Picture the yard as one chain: `[start1] 7 8 9 [end1]`. `moveBlock(7, 8, 1)` cuts the piece 7 8 and ties it in just before `end1`: `9 7 8`. Only the links at the three cut points change.

**Why this example?** it shows that a long block costs the same as a single coach.

### Brute force

Keep a `vector` or `list` per track and search for the named coach. With 40000 coaches and 40000 questions about coaches near the back that is over a thousand million steps.

### Optimal

Keep one `list<int>` for the whole yard, with a start and an end marker (value 0) for each track. Save the iterator of each coach in a `vector`, and the marker iterators in two more. `splice(pos, line, it)` relinks one node before `pos`; `splice(pos, line, first, last)` relinks a range, and because source and target are the same list it counts nothing and is constant time. So no command has to know a track. The shed is a `deque<int>`; a coach gets a fresh iterator when it returns.

## Writing The Solution

Make one `Yard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n + k).

Common mistake: passing `where[b]` as the end of the range; a range stops before its end, so it must be `next(where[b])`.

**Keep iterators to list nodes and move them with `splice`.**
