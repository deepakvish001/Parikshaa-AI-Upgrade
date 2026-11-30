**Task: a min priority queue with push, pop and peek.** Read q commands (1 ≤ q ≤ 2 · 10^5): "push x" with |x| ≤ 10^9, "pop" (remove the smallest and print it) or "peek" (print the smallest and keep it). On an empty queue, pop and peek print EMPTY. For push 5, push 2, push 8, peek, pop, pop, push 1, peek, pop, pop, pop the output is 2, 2, 5, 1, 1, 8, EMPTY.

Use `priority_queue<long long, vector<long long>, greater<long long>>` in C++ and `PriorityQueue<Long>` in Java: O(log q) per command. The starter reads every command and prints EMPTY; only the queue is missing.

The traps: C++ `priority_queue` is a max-heap by default, `pop()` returns nothing, and `top()` on an empty queue is undefined, so check `empty()` first. In Java `poll()` and `peek()` return `null` when empty; test for it before you print or unbox.
