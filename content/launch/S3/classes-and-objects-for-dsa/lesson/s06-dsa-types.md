3 small types cover a large share of DSA code:

| Type | Fields | Where you meet it |
|---|---|---|
| `Node` | a value and a link: `next` (or `left` and `right`) | linked lists, trees, tries |
| `Edge` | `u`, `v`, and a weight `w` | edge lists, minimum spanning tree, shortest paths |
| `Point` | `x`, `y` (or `row`, `col`) | geometry, grids, BFS on a board |

A **Node** points to another Node. In C++ the link is a pointer, `Node* next`, and a new node comes from `new Node(...)`; the program must `delete` it later. In Java the field `Node next` is already a reference, an empty link is `null`, and the garbage collector frees nodes nobody points to.

An **Edge** is plain data, so a C++ `struct` with aggregate init or a Java `record` fits it well. A **Point** often gets 1 or 2 methods, such as `dist2()`.

**Worked example 2: a linked list of Nodes and a graph of Edges.** The first half inserts 10, 20 and 30 at the front of an empty list. Each new node points to the old head and becomes the new head, so the list reads 30, 20, 10, and the walk from `head` along `next` adds up to 60. The second half stores a graph with 4 vertices as 4 edges. 1 pass over the edges adds both ends to `degree` and the weight to `total`: 4 + 7 + 2 + 5 = 18, and the degrees are 2, 2, 3 and 1.

> **Note:** `new` for every node is slow when there are 10^6 of them, and each Java object carries a hidden header of about 12 to 16 bytes. Later chapters store big trees in plain arrays for this reason. For learning and for small inputs, objects are clear and fine.
