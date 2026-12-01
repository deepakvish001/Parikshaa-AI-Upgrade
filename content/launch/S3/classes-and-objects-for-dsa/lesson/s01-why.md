Most DSA problems are about things, not single numbers. A graph has edges, each with 2 ends and a weight. A geometry problem has points with an x and a y. A linked list is made of nodes, each holding a value and a link to the next node.

You can keep edges in parallel arrays `u[i]`, `v[i]` and `w[i]`. Then you sort by weight, all 3 arrays must move together, and 1 slip mixes up the data.

A **class** (or a **struct**) lets you make your own type. `Edge` holds `u`, `v` and `w`, a `vector<Edge>` or `ArrayList<Edge>` holds whole edges, and 1 call sorts them.

This chapter teaches only what DSA needs: constructors, methods, `static`, private data, Node, Edge and Point, and how to make your type comparable for `sort`, `set` and `TreeSet`. It also covers the bug that catches almost everyone once: in C++ `b = a` copies an object, in Java it copies only a reference.
