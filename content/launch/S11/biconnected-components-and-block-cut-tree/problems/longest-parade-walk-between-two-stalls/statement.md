A drama troupe shows its new costumes in a parade through a fairground. The fairground has `n` stalls and `m` lanes. A lane joins two stalls, has a length, and can be walked both ways. Every stall can be reached from every other stall.

The lanes have one special property: **each lane is part of at most one loop**. A loop is a walk that returns to its start without repeating a stall or a lane.

For each of `q` parades you get a start stall `u` and an end stall `v`. The actors want to be seen for as long as possible, but they must **never pass the same stall twice**. **For each parade, find the largest total length of a walk from `u` to `v` that repeats no stall.**

Write the function `longestWalks(n, lanes, queries)` (in Python and C: `longest_walks`) that returns one length for each parade.
