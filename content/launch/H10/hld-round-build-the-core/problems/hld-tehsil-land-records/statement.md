**Write a class `Records`, the front of a tehsil's land records: it keeps each document on several nodes and works on when nodes die, even during a save.**

It is made once, as `Records(nodes, copies, place)`. `nodes` is a list of `N` nodes; `copies` is odd.

- `node.get(doc)` returns `(version, text)`, or `None` if this node has never had the document.
- `node.put(doc, version, text)` replaces what the node had.
- Both raise `Down` when the node is dead. It keeps what it had, and may come back later. A node can die during a `put`, before or after keeping it; both raise `Down`.

**Homes.** `place(doc)` gives a node's index. The homes are that node and the next `copies - 1` in the list; after the last, go on from index 0. Touch no other node. **Most** is `copies // 2 + 1` homes.

**`read(doc)`**

1. `get` from every home. If fewer than most answer, return `None`; nothing is put.
2. Take the newest answer, the one with the largest version. If no answer has the document, return `(0, None)`.
3. **Repair:** `put` this version and text to every home that answered with an older version or with `None`, and to no other.
4. Count the homes that answered with this version or whose `put` raised nothing. If they are at least most, return `(version, text)`, otherwise `None`.

**`save(doc, text, last)`**. `last` is the version the clerk saw before, 0 for a new document. A `text` of `None` deletes the document: it is saved like any other text, with a version of its own.

1. Do all of `read(doc)`, repairs too. If it gives `None`, return `"unavailable"`.
2. If the version it gives is not `last`, return `"conflict V"` with the version found, such as `"conflict 7"`.
3. Take the next number `V` from one counter for all documents: 1, 2, 3 and so on. It stays used whatever happens next; a save that ends at step 1 or 2 takes none.
4. `put` the text with version `V` once to every home, also to those that seemed dead.
5. If at least most of these raised nothing, return `"saved V"`, otherwise `"unsure V"`. Undo nothing.

**In Java, C++ and JavaScript.**

- `None` is `null` (Java, JavaScript) or `nullopt` (C++), also as the text of a deleted document.
- Java and C++: `node.get` and `read` return a `Found` with `version` and `text`. In JavaScript they return `[version, text]`.
- In Java, `place.of(doc)` gives the index of the first home. In C++, `nodes` holds pointers: `nodes[i]->get(doc)`.
- `Down` is thrown and caught as an exception; in Java it is a checked one.
- `a // b` is division rounded down: `a / b` for whole numbers from 0 up in Java and C++, `Math.floor(a / b)` in JavaScript.
