**C++.** `struct` and `class` differ in 1 thing only: in a `struct` members are **public** by default, in a `class` **private**. Both can have constructors, methods and operators. The usual habit: `struct` for plain data like Edge and Point, `class` when methods guard hidden data.

A struct without its own constructor can be filled with braces, in field order. This is **aggregate initialization**:

```cpp
struct Edge { int u, v, w; };                     // public by default
Edge e{0, 1, 4};                                  // u = 0, v = 1, w = 4
vector<Edge> edges = {{0, 1, 4}, {1, 2, 7}};      // a whole list at once
```

**Java.** There is no `struct`; all code lives inside a class. For small data, Java 16 added the **record**:

```java
record Edge(int u, int v, int w) {}               // Java 16+
Edge e = new Edge(0, 1, 4);
int weight = e.w();                               // accessor, not e.w
```

That 1 line gives a constructor, the accessors `u()`, `v()` and `w()`, and ready-made `equals`, `hashCode` and `toString`. Its fields are **final**, so a record never changes.

> **Note:** A record suits an Edge. A Node whose `next` changes, or a Point you move, needs a normal class.
