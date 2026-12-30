**Write a class `Shelves` that keeps the shelf of every library book on several nodes, and reads it back while some nodes are down.**

The program makes one `Shelves(nodes, w, r)`. `nodes` is a list of node objects, numbered from 0. Every node has two methods:

- `node.put(book, version, shelf)` stores the copy and returns `True`. A node that is down stores nothing and returns `False`.
- `node.get(book)` returns the node's copy as `(version, shelf)`. A node that is up but never got the book returns `(0, "-")`. A node that is down returns `None`.

A node that comes up again still has its old copies. It may have missed some writes.

Write these methods:

- `write(book, version, shelf)`: call `put` on every node, once each. Return `True` if at least `w` nodes stored it, else `False`. Copies of a failed write are **not** taken back. The program gives every write a larger version than all writes before it.
- `read(book, start)`: call `get` on node `start`, then on the next numbers; after the last node comes node 0. Stop only when `r` nodes have answered or every node was asked once, even if `r` answers are no longer possible. `None` is no answer, but `(0, "-")` is one. With `r` answers, return the pair with the largest version. With fewer, return `None`.

The program counts your calls to the nodes, so in `read` make no call beyond these. `r + w` may be too small to promise the newest shelf; follow the same rules then.
