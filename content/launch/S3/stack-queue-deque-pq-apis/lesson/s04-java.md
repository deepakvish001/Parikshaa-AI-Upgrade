Java splits the idea into **interfaces** and **classes**. `Queue<E>` names the queue operations; `Deque<E>` adds both-end and stack operations. `ArrayDeque<E>` is the class for both: a growing circular array, every end operation amortised O(1).

Each operation has 2 forms: one **throws** on failure, the other returns `null` (or `false` for an add).

| Task | Throws | Returns `null` / `false` |
|---|---|---|
| queue: add at the back | `add(x)` | `offer(x)` |
| queue: remove the front | `remove()` | `poll()` |
| queue: read the front | `element()` | `peek()` |
| stack: add, remove the top | `push(x)`, `pop()` | —, `poll()` |
| deque: both ends | `addFirst`, `removeLast`, ... | `offerFirst`, `pollLast`, ... |

`push` is `addFirst` and `pop` is `removeFirst`, so a stack's top is the deque's **front**. Unlike C++, `pop()` and `poll()` **return** the value. Declare the interface type: `Deque<Integer> st = new ArrayDeque<>();`, `Queue<Integer> q = new ArrayDeque<>();`.

Why not the others? `java.util.Stack` is legacy: it extends `Vector`, so every call is `synchronized` and slower, and it allows index access. `LinkedList` makes 1 node object per element: more memory, worse cache use.

> **Note:** `ArrayDeque` rejects `null`: `offer(null)` throws `NullPointerException`, because `poll()` uses `null` to say "empty".
