The same ideas under 2 sets of names, with the cost of each call:

| Task | C++ | Java | Cost |
|---|---|---|---|
| stack | `stack<T>` (over `deque`) | `Deque<T> s = new ArrayDeque<>()` | |
| push, read top, pop | `push`, `top`, `pop` (`void`) | `push`, `peek`, `pop` (returns it) | O(1) |
| queue | `queue<T>` (over `deque`) | `Queue<T> q = new ArrayDeque<>()` | |
| add, read front, remove | `push`, `front`, `pop` | `offer`, `peek`, `poll` | O(1) |
| deque ends | `push_front`, `pop_back`, `front`, `back` | `offerFirst`, `pollLast`, `peekFirst`, `peekLast` | O(1) |
| index i | `d[i]` | none | O(1) in C++ |
| max-heap | `priority_queue<T>` | `new PriorityQueue<>(Collections.reverseOrder())` | |
| min-heap | `priority_queue<T, vector<T>, greater<T>>` | `new PriorityQueue<>()` | |
| heap: add, remove top | `push`, `pop` | `offer`, `poll` | O(log n) |
| heap: read top | `top` | `peek` | O(1) |
| heap from n values | range constructor | `new PriorityQueue<>(collection)` | O(n) |
| heap: remove any x, contains | not offered | `remove(x)`, `contains(x)` | O(n) in Java |
| empty, size | `empty()`, `size()` | `isEmpty()`, `size()` | O(1) |
| read when empty | undefined behaviour | `peek` / `poll`: `null`; `pop` / `remove`: exception | |

The Java deque costs are amortised: when the array is full it moves to a bigger one, which costs O(n) once but keeps the average at O(1). A C++ `deque` grows in fixed-size blocks, so it never copies all of its elements.
