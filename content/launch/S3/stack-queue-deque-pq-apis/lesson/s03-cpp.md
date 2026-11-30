In C++, `stack` and `queue` are **container adaptors**: thin wrappers that keep their data in another container, a `deque` by default, and show only the allowed operations.

| Task | `stack<T>` | `queue<T>` | `deque<T>` |
|---|---|---|---|
| add | `push(x)` (on top) | `push(x)` (at the back) | `push_back(x)`, `push_front(x)` |
| read next | `top()` | `front()`, `back()` | `front()`, `back()`, `d[i]` |
| remove | `pop()` | `pop()` (from the front) | `pop_back()`, `pop_front()` |

Every row is O(1); `size()` and `empty()` too. Inserting in a deque's middle is O(n).

2 rules catch almost everyone:

- `pop()` returns **nothing** (`void`). Read `top()` or `front()` first, then `pop()`.
- `top()`, `front()` or `pop()` on an empty container is **undefined behaviour**: no exception, often a wrong answer. Check `empty()` first.

`stack<int, vector<int>>` also works, but `queue` needs `pop_front`, so not a `vector`.

**Worked example 1: a stack, a queue and a deque on the same input.** 10, 20, 30 go into a stack and a queue: the stack pops them reversed, the queue in order. The deque gets 10 and 20 at the back and 5 at the front, so it holds 5 10 20; after 1 pop from each end only 10 is left. The last line checks `empty()` before reading.
