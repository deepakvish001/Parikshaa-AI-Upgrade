## Problem

**Keep each book's shelf on n nodes, and answer reads and writes from the nodes that are up.**

```text
Input            Output
9                stored v1 calls 3
3 2 2            stored v2 calls 3
write atlas A4   C7 v2 calls 2
down 2           - v0 calls 2
write atlas C7   C7 v2 calls 3
up 2
read atlas 2
read poems 0
down 0
read atlas 0
```

Node 2 sleeps through version 2 and still holds `A4`. The read hears `A4` from node 2 and `C7` from node 0; version 2 is larger, so it says `C7`.

## Understand The Problem

- `w` says how many copies make a write good, `r` how many answers make a read good.
- A node that is up and has nothing has still answered. Silence is something else.
- A failed write is not an undone write. Some node may hold it, and a later read may show it.

> **Note:** Nobody mends node 2 here. It stays old until the next write of that book.

## Coming Up With The Solution

### Example 1: five nodes

Take `n` 5, `w` 3, `r` 3. Nodes 0 and 1 are down while version 8 is written, so it is on nodes 2, 3 and 4. They come back. A read from node 0 asks 0, 1 and 2. 2 answers are old, 1 has version 8, and the read returns version 8.

**Why this example?** 3 + 3 is more than 5, so any 3 nodes share one with the 3 that stored the write. That one node is enough, if you compare versions.

### Brute force

Keep all writes with the nodes that were up, and look back for every read. With 2000 lines each read walks a long history.

### Optimal

Let the nodes hold the copies. A write goes to all nodes and counts `True`. A read walks from `start`, skips `None`, and at the answer number `r` returns the largest pair.

## Writing The Solution

Make one `Shelves`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per call and the extra space is O(1) beside the nodes.

Common mistake: Returning the first answer. The quorum was met, but its whole use is that one of the answers is new, and you do not know in advance which.

**A quorum makes sure that the newest copy is among the answers; the version tells you which one it is.**
