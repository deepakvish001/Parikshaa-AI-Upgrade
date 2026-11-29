**C++.** `struct` and `class` are the same thing with 1 difference: inside a `struct` everything is **public** unless you say otherwise, and inside a `class` everything is **private** unless you say otherwise. Both can have constructors, methods and operators.

The habit most coders follow: use `struct` for plain data like Edge and Point, and `class` when you hide data behind methods, like a stack that guards its own size.

A struct with no constructor of its own can be filled with braces, in the order of its fields. This is called **aggregate initialization**:

```cpp
struct Edge { int u, v, w; };                     // public by default
Edge e{0, 1, 4};                                  // u = 0, v = 1, w = 4
vector<Edge> edges = {{0, 1, 4}, {1, 2, 7}};      // a whole list at once
```

**Java.** Java has no `struct`. Every piece of code lives inside a class. For small data, Java 16 added the **record**:

```java
record Edge(int u, int v, int w) {}               // Java 16+
Edge e = new Edge(0, 1, 4);
int weight = e.w();                               // accessor, not e.w
```

1 line gives you a constructor, the accessors `u()`, `v()` and `w()`, and ready-made `equals`, `hashCode` and `toString`. The fields of a record are **final**: once built, a record cannot change.

> **Note:** A record suits an Edge, which never changes. A Node whose `next` link changes, or a Point you move, needs a normal class with fields you can assign.

In a contest file, put your small classes inside `Main` as `static class Point { ... }`. Without `static`, the class belongs to 1 object of `Main`, and `new Point(...)` inside `static main` does not compile.
