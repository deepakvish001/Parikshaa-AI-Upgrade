`sort` has to ask, again and again, "does a come before b?". For `int` it knows the answer. For your `Edge` it does not, so you must tell it.

**C++: `operator<`.** Write a member `bool operator<(const Edge& o) const` that returns true when this edge comes before `o`. Compare the first key; only on a tie, look at the next key:

```cpp
bool operator<(const Edge& o) const {
    if (w != o.w) return w < o.w;      // first by weight
    if (u != o.u) return u < o.u;      // then by u
    return v < o.v;                    // then by v
}
```

Now `sort(edges.begin(), edges.end())` works, and so do `set<Edge>`, `map<Edge, int>` and `priority_queue<Edge>` (which puts the **largest** on top). For another order without touching the struct, pass a **compare function**, usually a lambda: `sort(v.begin(), v.end(), [](const Edge& a, const Edge& b) { return a.w > b.w; });`.

The rule must be **strict**: for 2 equal edges, `a < b` and `b < a` must both be false. Never write `<=`. With `<=`, `sort` can read past the end of the array or never finish.

**Java: `Comparable` and `Comparator`.** A class says `implements Comparable<Edge>` and writes `public int compareTo(Edge o)`, which returns a negative number, 0 or a positive number. `Collections.sort`, `Arrays.sort`, `TreeSet`, `TreeMap` and `PriorityQueue` (smallest on top) all use it. For another order, pass a `Comparator`: a lambda `(a, b) -> ...` or `Comparator.comparingInt(Edge::w)`.

Inside `compareTo`, use `Integer.compare(w, o.w)`, never `return w - o.w;`. With values near 2 · 10^9 the subtraction overflows and the sign comes out wrong.

**Equal is a different question.** A sorted set treats 2 objects as the same when the comparison says 0. A hash set asks something else:

- In Java, `a == b` on objects asks "are these the **same object**?", not "same contents?". `a.equals(b)` compares contents only if the class overrides `equals`. `HashSet` and `HashMap` need `equals` **and** `hashCode`, overridden together. A record does both for you; the full contract comes in the hashing chapter of S3.
- In C++, `a == b` on a struct does not compile until you write `operator==` (or, in C++20, ask for `= default`).
