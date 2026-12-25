## Problem

**Buy kettles in a tree of rooms so that every room is served, each kettle serving at most k neighbours, at the smallest cost.**

```text
Input        Output
4 2          11
10 1 10 10
1 2
2 3
2 4
```

The kettle in room 2 is very cheap but has only two places for three neighbours, so one neighbour pays for its own, and the total is 11.

## Understand The Problem

- Each room without a kettle counts against exactly one neighbour.
- A kettle never needs help from another one.
- With one room the answer is its own cost.

> **Note:** The limit is what makes this different from plain covering: a chosen room must now pick which neighbours it serves.

## Coming Up With The Solution

### Example 1: a cheap middle with one place

Take three rooms in a line with prices 8, 1, 8 and `k = 1`. The middle kettle serves one end, and the other end buys its own: 1 + 8 = 9.

**Why this example?** It shows that a single cheap kettle cannot always cover its whole neighbourhood.

### Brute force

Try every set of rooms and then try to hand out the others. There are 2^30000 sets.

### Optimal

Root the tree. For each room keep four costs: `own`, with a kettle and up to k children served; `spare`, with a kettle and only k-1 children, because the parent takes a place; `child`, without a kettle, served by a child; `parent`, without one, waiting for the parent. Without help from this room a child costs the smaller of its own and child. Serving it instead saves that minus its parent value. A kettle takes the largest positive savings. A room served by a child adds the smallest extra price of turning one child into spare.

## Writing The Solution

Read the input, call `cheapestKettles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-kettle-rooms-limited-ne-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: giving a kettle k children and the parent as well.

**With a capacity, sort the savings of the children and keep the best ones.**
