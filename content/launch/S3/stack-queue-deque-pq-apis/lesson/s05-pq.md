A priority queue always hands out the "best" element first. Inside is a **binary heap**: an array that acts as a complete binary tree, each parent no worse than its 2 children. The best element sits at index 0, so reading it is O(1); adding or removing moves 1 element along 1 path, O(log n).

The 2 languages pick **opposite defaults**:

| | C++ `priority_queue<int>` | Java `PriorityQueue<Integer>` |
|---|---|---|
| default | **max**-heap | **min**-heap |
| the other kind | `priority_queue<int, vector<int>, greater<int>>` | `new PriorityQueue<>(Collections.reverseOrder())` |
| add, remove top, read top | `push`, `pop` (`void`), `top` | `offer`, `poll`, `peek` |
| empty | `top()` is undefined behaviour | `poll()`, `peek()` return `null` |

A Java max-heap can also use `(a, b) -> Integer.compare(b, a)`, but **not** `(a, b) -> b - a`: the subtraction can overflow. For a = 2000000000 and b = −2000000000, b − a = −4000000000 wraps to +294967296, which says "a after b", so the "max-heap" hands out −2000000000 first.

**Worked example 2: the same numbers, 2 kinds of heap.** From {5, 1, 8, 3, 9, 2} the max-heap pops 9 8 5 3 2 1 and the min-heap 1 2 3 5 8 9. C++ builds both from the range in O(n), not O(n log n): the constructor "heapifies". Java's `new PriorityQueue<>(collection)` heapifies too, but only in natural order, so the max-heap is filled by `addAll`: n adds, O(n log n). The last line shows the safe comparator on ±2000000000.

> **Note:** A heap's array is **not sorted**. Printing or looping over a Java `PriorityQueue` shows the heap array, such as [1, 3, 8, 5, 6]. Only repeated `poll()` gives sorted order.
