## Problem

**Rent nodes and give copies to the hottest pages so that no node is overloaded and every page can still be corrected in time.**

```text
Input
2
{"pages": [[101, 3000, 20], [206, 900, 20], [309, 700, 20], [410, 500, 20]], "node_rps": 2000, "node_mb": 60, "write_ms": 10, "fresh_ms": 35, "node_price": 50, "copy_price": 8, "budget": 310}
{"pages": [[101, 3000, 20], [206, 900, 20], [309, 700, 20], [410, 500, 20]], "node_rps": 2000, "node_mb": 60, "write_ms": 10, "fresh_ms": 15, "node_price": 50, "copy_price": 8, "budget": 900}

Output
{"nodes": 5, "hot": 2, "copies": 3}
load:ok memory:ok fresh:ok cost:ok
null
no design
```

Page 101 has twice the reads a node may take. 3 copies bring it to 1000 a node, and there page 206 still fits beside it.

## Understand The Problem

- More nodes spread the pages, but one page stays whole on its node.
- A copy costs three things here: money, memory on a second node, and one more write at a correction.
- `id % n` gives every page a new home when `n` changes, so two hot pages can meet again on a larger cluster.

> **Note:** The first `hot` pages of the list are the hottest, because the list is sorted by reads.

## Coming Up With The Solution

### Example 1: two hot pages on one node

Pages 6 and 9 have 700 reads each, and a node may take 750. With 3 nodes both live on node 0: 1400, far too much. With 2 nodes they are on nodes 0 and 1, and both hold.

**Why this example?** The smaller cluster holds and the larger does not. A rule like "add nodes until it is calm" sees this only by luck.

### Brute force

Run all designs: 24 numbers of nodes, 12 of copies and up to 31 of hot pages are almost 7000 for one case, and each run walks over all pages.

### Optimal

Let the needs cut the range first. `fresh_ms // write_ms` is the most copies a page may have, so a design beyond it is not worth a run. The total of all reads tells how few nodes are too few. The budget ends the loops over nodes and over hot pages, because each step adds to the cost. What is left is run in the simulator, and the first design that holds is the answer.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(nodes · copies · hot · pages) and the extra space is O(nodes).

Common mistake: Looking at the average load. Four nodes at 60% on average can hide one at 180%, and that is the node with the page that everybody opens this morning.

**Nodes spread many keys, copies spread one key.**
