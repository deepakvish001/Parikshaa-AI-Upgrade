**Write a class `Reader` that answers price reads for a chain of medicine shops from the first replies, and mends every node that shows an old copy.**

Every medicine has a copy on several nodes: a version and a price. The largest version is the newest. For each read, the program asks all nodes, and their replies come one by one, in any order. Many reads can be open at the same time.

The program makes one `Reader(r, answer, mend)` and calls:

- `start(rid)`: a new read with the name `rid` begins.
- `reply(rid, node, version, price)`: the reply of one node to that read. A node replies at most once to a read.
- `close(rid)`: the time of that read is over. If it was answered already, call nothing. Nothing more comes for it, and the name is never used again.

You call the two functions you were given:

- `answer(rid, version, price)`, exactly once for each read that gets `r` replies: during reply number `r`, with the newest copy among these `r`. If a read is closed with fewer than `r` replies, call `answer(rid, None, None)` instead, and mend nothing.
- `mend(rid, node, version, price)` gives a node the newest copy that this read has seen so far.

**When to mend:** before reply number `r`, never. During reply number `r`, right after `answer`, and during each later reply: mend every node that has replied to this read and whose copy is older than the newest seen so far, in rising order of node number. A mended node holds the copy you gave it, so do not send it the same version again. If a later reply brings a newer version, it needs mending once more.

**In Java, C++ and JavaScript.**

- Java: call the two functions as `answer.accept(rid, version, price)` and `mend.accept(rid, node, version, price)`. For a failed read: `answer.accept(rid, null, null)`.
- C++: call the two as `answer(rid, version, price)` and `mend(rid, node, version, price)`. For a failed read: `answer(rid, nullopt, nullopt)`.
- JavaScript: for a failed read call `answer(rid, null, null)`.
