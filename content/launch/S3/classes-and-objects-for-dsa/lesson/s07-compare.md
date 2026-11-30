`sort` keeps asking "does a come before b?". For your `Edge` you must answer.

**C++: `operator<`.** Return true when this edge comes first. Compare the first key; only on a tie, the next:

```cpp
bool operator<(const Edge& o) const {
    if (w != o.w) return w < o.w;      // first by weight
    if (u != o.u) return u < o.u;      // then by u
    return v < o.v;                    // then by v
}
```

Now `sort`, `set<Edge>`, `map<Edge, int>` and `priority_queue<Edge>` (largest on top) work. For another order, pass a lambda: `sort(v.begin(), v.end(), [](const Edge& a, const Edge& b) { return a.w > b.w; });`. The rule must be **strict**: for 2 equal edges, `a < b` and `b < a` are both false. Never use `<=`; `sort` can then crash or loop.

**Java: `Comparable` and `Comparator`.** `implements Comparable<Edge>` plus `public int compareTo(Edge o)`, returning a negative number, 0 or a positive number, is used by `Collections.sort`, `Arrays.sort`, `TreeSet`, `TreeMap` and `PriorityQueue` (smallest on top). For another order, pass a `Comparator`, such as `Comparator.comparingInt(Edge::w)`. Use `Integer.compare(w, o.w)`, never `w - o.w`, which overflows near 2 · 10^9.

**Equal is a different question.** A sorted set treats 2 objects as the same when the comparison says 0. In Java, `a == b` asks "same object?"; `equals` compares contents only if overridden, and `HashSet` needs `equals` and `hashCode` overridden together (a record does both; the full contract comes in the S3 hashing chapter). In C++, `==` on a struct does not compile until you write `operator==`.
