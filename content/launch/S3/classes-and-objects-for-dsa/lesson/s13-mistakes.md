**"In Java, `Point b = a;` is a copy."** It is a second name for the same object; change `b.x` and `a.x` changes. A `Point cur = start;` that also moves `start` is the classic case. Copy with `new Point(a.x, a.y)`.

**"C++ copies are free, so I pass by value."** `f(vector<Edge> e)` copies every edge on every call, turning O(n) into O(n · q). Write `const vector<Edge>&`.

**"`<=` in `operator<` is fine."** It breaks the strict rule, and `std::sort` has undefined behaviour: wrong order, a crash or an endless loop.

**"`return x - o.x;` is a short `compareTo`."** With values near ±2 · 10^9 it overflows and flips the order. Use `Integer.compare`.

**"`a == b` checks whether 2 Java points are equal."** It checks for the same object. Override `equals` with `hashCode`, or use a record.

**"A static field is per object."** There is 1 copy for the class. If you count with it across test cases, reset it yourself.
