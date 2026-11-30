**"`int x = st.pop();` gives the top."** In C++ `pop()` returns `void`, so this does not compile. Write `int x = st.top(); st.pop();`.

**"C++ `priority_queue` gives the smallest first."** It gives the largest; Java's gives the smallest. Code ported between the 2 often breaks right here.

**"`(a, b) -> b - a` is a fine max-heap comparator."** Only for small values. Use `Integer.compare(b, a)`.

**"`java.util.Stack` is the Java stack."** It is a synchronized `Vector`. Use `ArrayDeque`.

**"`top()` on an empty stack throws."** In C++ it is undefined behaviour. Check `empty()` first.

**"A heap keeps equal elements in arrival order."** It is not stable. Add a tie-break, such as an id, to the comparator.

**"`pq.remove(x)` in Java is O(log n)."** Finding x is a linear search: O(n).
