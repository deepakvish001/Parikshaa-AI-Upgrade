There are `n` students with roll numbers `a[i]`. **Count the pairs of students that can share a room.** Both rules must hold:

- the **sum** of their roll numbers is divisible by `k`, and
- the **difference** of their roll numbers is divisible by `m`.

A number `x` is **divisible** by `d` when `x = d · t` for some integer `t`, so `0` is divisible by every `d`. A pair is two different students, in any order. Two students with the same roll number are still two students.

Write the function `countRoomPairs(k, m, a)` (in Python and C: `count_room_pairs`).
