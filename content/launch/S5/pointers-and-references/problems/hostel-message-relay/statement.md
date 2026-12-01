In Ganga hostel there is no notice board on the top floors, so notices travel by word of mouth. There are `n` students, numbered `1` to `n`. Student `i` lives in room `val[i]` (two students who share a room have the same room number). When student `i` hears a notice, they pass it to exactly one friend, student `nxt[i]`, or to nobody if `nxt[i]` is `0`.

The warden asks `q` questions. Each question gives a student `s` and a number `k`. A notice starts with student `s`, who is the **1st** person to hear it. The 2nd person is `nxt[s]`, and so on.

**For each question, print the room of the `k`-th person to hear the notice, or `none` if the notice stops before `k` people hear it.**

The students are nodes kept in arrays: `val[i]` is the value of node `i`, and `nxt[i]` is its arrow, with `0` as null. You may walk the arrays, or build real nodes with pointers (C++) or references (Java).

Write the function `kthValue(start, k, val, nxt)` (in Python and C: `kth_value`). It returns the room of the `k`-th person, or `-1` if there is no `k`-th person. Then print `none` for `-1`.

Some facts to keep in mind:

- No notice ever comes back to someone who already heard it: the passing never loops.
- `k = 1` is the start itself.
- `k` can be much bigger than the number of students. Stop as soon as the notice stops: never take `nxt` of `0`.
