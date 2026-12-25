## Problem

**How do you write a class that owns a chain of nodes, so that copies are independent, moves are free and nothing leaks?**

```text
Input   Output
2 5     1 7 7 1 1
1 1 7   2 7 10 2 2
1 1 3   2 7 10 4 4
3 2 1   2 7 10 4 4
4 1 1   0 -1 0 4 4
6 2     end 0
```

Board 1 gets two nodes. Copying it to board 2 makes two more, so `alive` and `made` are 4. The self move changes nothing, and moving board 2 into the archive only hands over pointers.

## Understand The Problem

- `alive` shows leaks; `made` shows copies that should have been moves.
- After a move the source must be a real empty chain: length 0 and no nodes.

> **Note:** the archive is a vector, so it moves or copies your chains on its own when it grows.

## Coming Up With The Solution

### Example 1: one move and one reuse

Board 1 holds stops 5 and 6. Move it to board 2: board 2 now points to the same two nodes, and board 1 has head, tail and length cleared. Add stop 9 to board 1: it is a fresh chain of one node. `alive` is 3 and `made` is 3.

**Why this example?** a forgotten length or tail in the source would show in exactly this reuse.

### Brute force

Give every chain a full copy whenever it changes hands, and delete the source after. The stops come out right, but each copy creates nodes, so `made` is far too large.

### Optimal

Keep `head`, `tail` and `len`. One helper destroys all nodes in a loop, one appends a copy of another chain, one takes over the three members and clears the source. The five special members are short calls of these. Both assignments first check that the source is another object. The move constructor and move assignment are `noexcept`, so a growing vector moves the chains instead of copying them.

## Writing The Solution

Make one `TripChain`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * L) and the extra space is O(total nodes).

Common mistake: leaving out `noexcept`: every stop is right, yet the archive makes new nodes each time it grows.

**Own it, then decide all five: destroy, copy twice, move twice.**
