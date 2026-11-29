**"In Java, `Point b = a;` gives me a copy."** It gives you a second name for the same object. Change `b.x` and `a.x` changes too. This is the most common object bug in Java DSA code: a `Point cur = start;` that then moves `start` as well. Make a real copy with `new Point(a.x, a.y)`.

**"In C++, copying is free, so I pass by value."** `int f(vector<Edge> e)` copies every edge on every call. Called once per query, it turns an O(n) solution into O(n · q). Write `const vector<Edge>& e`.

**"`<=` in `operator<` is fine, it only matters for ties."** It breaks the strict rule. `std::sort` then has undefined behaviour: wrong order, a crash, or an endless loop. Use `<` only.

**"`return x - o.x;` is a short `compareTo`."** With x = 2 · 10^9 and o.x = −2 · 10^9, the difference does not fit in `int` and wraps to a negative number, so the order flips. Use `Integer.compare`.

**"`a == b` checks whether 2 Java points are equal."** It checks whether they are the same object. 2 separate `new Point(1, 2)` objects are `==` false. Override `equals` (and `hashCode` with it), or use a record.

**"My nested class is fine without `static`."** Inside `static main`, `new Point(1, 2)` then fails with "non-static variable this cannot be referenced from a static context". Write `static class Point`.

**"A static field is per object."** No: 1 copy for the whole class. Counting with a static field across test cases also means you must reset it yourself.
