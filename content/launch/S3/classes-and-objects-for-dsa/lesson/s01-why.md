Most DSA problems are about things, not single numbers. A graph has edges, and each edge has 2 ends and a weight. A geometry problem has points, each with an x and a y. A linked list is made of nodes, and each node holds a value and a link to the next node.

You can keep these in parallel arrays: `u[i]`, `v[i]` and `w[i]` for edge i. It works until you need to sort the edges by weight. Then all 3 arrays must move together, and 1 slip mixes the end of one edge with the weight of another.

A **class** (or a **struct**) lets you make your own type. `Edge` has `u`, `v` and `w` inside it. A `vector<Edge>` or an `ArrayList<Edge>` then holds whole edges, and 1 call sorts them.

This chapter teaches only the part of classes that DSA needs: constructors, methods, `static`, private data, small types like Node, Edge and Point, and how to teach your type to compare itself, so that `sort`, `set` and `TreeSet` work with it. It also covers the bug that catches almost everyone once. In C++, `b = a` copies an object. In Java, it copies only a reference, and both names now point to the same object.
