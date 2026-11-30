**C++:**

- `priority_queue<int>` is a **max**-heap; a min-heap is `priority_queue<int, vector<int>, greater<int>>`.
- `pop()` returns nothing: read `top()` or `front()` first. On an empty container all 3 are undefined behaviour, with no exception to catch.
- A comparator returns true when a comes out **after** b, the reverse of how `sort` feels. It must be a strict "less than": `a >= b` instead of `a > b` is undefined behaviour.
- No iteration, no `clear()`, no search, no "change a priority". To reset: `pq = priority_queue<int>();`.

**Java:**

- `PriorityQueue` is a **min**-heap; for a max-heap use `Collections.reverseOrder()` or `(a, b) -> Integer.compare(b, a)`. `b - a` can overflow.
- `ArrayDeque` for stacks and queues, not `Stack` or `LinkedList`. It and `PriorityQueue` reject `null`.
- `poll()` and `peek()` return `null` when empty, so `int x = pq.poll();` throws `NullPointerException` while unboxing.
- Elements are boxed `Integer` objects: for 10^6 values, several times the memory of an `int[]`.

> **Note:** Iterating or printing a `PriorityQueue` shows the heap array, not sorted order.
