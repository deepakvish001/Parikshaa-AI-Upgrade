**"`push_back` is always O(1)."** It is **amortised** O(1). The push that fills the block copies all n items. Over many pushes the average is O(1), but 1 push can be slow.

**"`reserve(n)` makes n items I can write to."** It only makes room; the size stays 0, so `v[3] = 7` after `reserve` is undefined behaviour. Use `vector<int> v(n)` or `resize(n)` to get n real items, or `reserve` and then `push_back`.

**"Inserting at the front of a `vector` is cheap, it is just 1 item."** Every other item shifts 1 slot: O(n). Doing it q times is O(q²). Use a `deque`, or push at the back and reverse once at the end.

**"Java's `Stack` and `LinkedList` are the natural stack and queue."** They work, but `ArrayDeque` is faster and leaner for both jobs.

**"I can remove items inside a for-each if I am careful."** In Java that usually throws a ConcurrentModificationException; in C++ it is undefined behaviour. Use `it.remove()` / `it = v.erase(it)`, or `removeIf` / `remove_if`.

**"An `int[]` works as a key in a `HashSet`."** It compares by reference, so 2 arrays with the same numbers are 2 different keys. Use a `record`, or a `long` that packs both values.

**"Keeping an iterator or pointer to `v[0]` is safe while I push."** After a push that grows the block, it points at freed memory. Keep an index instead.
