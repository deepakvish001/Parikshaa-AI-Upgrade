3 small types cover much of DSA code:

| Type | Fields | Where you meet it |
|---|---|---|
| `Node` | a value and `next` (or `left` and `right`) | linked lists, trees, tries |
| `Edge` | `u`, `v` and a weight `w` | edge lists, spanning trees, shortest paths |
| `Point` | `x`, `y` (or `row`, `col`) | geometry, grids, BFS on a board |

In C++ a Node's link is a pointer, `Node* next`; a node comes from `new` and must be `delete`d later. In Java `Node next` is already a reference, an empty link is `null`, and the garbage collector frees unused nodes. An Edge is plain data: a `struct` or a `record`.

**Worked example 2: a linked list of Nodes and a graph of Edges.** Inserting 10, 20 and 30 at the front makes each new node point to the old head, so the list reads 30, 20, 10 and its sum is 60. Then a graph with 4 vertices is stored as 4 edges. 1 pass adds both ends to `degree` and the weight to `total`: 4 + 7 + 2 + 5 = 18, with degrees 2, 2, 3 and 1.

> **Note:** With 10^6 nodes, `new` per node is slow, and each Java object has a hidden header of about 12 to 16 bytes. Later chapters keep big trees in arrays for this reason.
