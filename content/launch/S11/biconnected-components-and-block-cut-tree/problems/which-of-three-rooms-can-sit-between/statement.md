A drama troupe rehearses in a building with `n` rooms and `m` passages. A passage joins two rooms and can be walked both ways. Every room can be reached from every other room.

The prop runner carries a wet painted backdrop. On one trip he must **never enter the same room twice**, or the paint smudges.

The stage manager asks `q` questions. Each question names three different rooms `a`, `b`, `c`. For each of the three rooms in turn, decide: **is there such a trip between the other two rooms that passes through this room?**

So the answer to a question has three characters. The first is `1` if some trip from `b` to `c` passes through `a`, else `0`. The second is about `b` on a trip between `a` and `c`. The third is about `c` on a trip between `a` and `b`.

Write the function `middleRooms(n, edges, queries)` (in Python and C: `middle_rooms`) that returns one string of three characters for each question.
