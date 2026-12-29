A building has `n` rooms and `m` two-way passages. Every room can be reached from every other room. A trip must **never enter the same room twice**.

Each of `q` questions names three different rooms `a`, `b`, `c`. For each of the three rooms in turn, decide: **is there such a trip between the other two rooms that passes through this room?**

So the answer to a question has three characters:

- the first is `1` if some trip from `b` to `c` passes through `a`, else `0`;
- the second is about `b` on a trip between `a` and `c`;
- the third is about `c` on a trip between `a` and `b`.

Write the function `middleRooms(n, edges, queries)` (in Python and C: `middle_rooms`) that returns one string of three characters for each question.
