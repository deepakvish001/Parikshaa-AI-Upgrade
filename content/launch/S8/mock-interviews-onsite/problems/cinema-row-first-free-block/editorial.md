## Problem

**Serve bookings of side by side seats and releases of stretches.**

```text
Input   Output
10 6    1 4 0 2 8
B 3
B 4
B 4
L 2 4
B 4
B 3
```

Seats 1 to 7 fill up, four do not fit, then seats 2 to 5 open again and are booked from seat 2.

## Understand The Problem

- A booking takes the block with the smallest first seat.
- A release may include seats that are already free.
- A failed booking changes nothing and reports 0.

> **Note:** In a design round, say what each node stores before writing any code.

## Coming Up With The Solution

### Example 1: a run across two halves

Halves `x x . .` and `. . . x`, where a dot is free. The left half has a best run of 2 and the right half 3, but together the middle has 2 + 3 = 5 free seats.

**Why this example?** It shows why a node needs the runs that touch its ends.

### Brute force

Keep a flag per seat and scan for every booking. With 100000 seats and 20000 requests that is up to 2 billion steps.

### Optimal

Each node of a segment tree stores the free run at its left end, at its right end and the best anywhere inside. Parents are built from children, and the crossing run is left child's right plus right child's left. A lazy mark paints a whole segment free or booked. To book, go down: left child if it has a run of k, else the crossing run if long enough, else the right child. Then paint that range.

## Writing The Solution

Read the input, call `seatDesk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cinema-row-first-free-block-run]]

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: checking the right child before the run across the middle, which books a later block.

**For first fit in a changing row, keep prefix, suffix and best runs in a tree.**
