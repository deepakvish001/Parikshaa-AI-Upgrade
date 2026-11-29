**Task: a line with 2 doors.** A counter line lets people join or leave at both ends. Process q operations (1 ≤ q ≤ 2 · 10^5): `push_front x`, `push_back x` (−10^9 ≤ x ≤ 10^9), `pop_front`, `pop_back`, `front`, `back` and `size`. A pop prints the value it removes. `front` and `back` print a value without removing it. `size` prints the count. If the line is empty, every pop, `front` and `back` prints `empty`.

For push_back 5, push_back 7, push_front 3, front, back, pop_front, size, pop_back, front the output is 3, 7, 3, 2, 7, 5.

Every operation must be O(1), so use `deque` (C++) or `ArrayDeque` (Java). A `vector` with `insert(v.begin(), x)` is O(q²) in the worst case. The starter reads the operations but does nothing yet.

The traps: in C++, `front()` or `pop_front()` on an empty deque is undefined behaviour, so check `empty()` first. In Java, `pollFirst()` on an empty deque returns `null`, which would print the word null. Build all the output in 1 `StringBuilder`.
