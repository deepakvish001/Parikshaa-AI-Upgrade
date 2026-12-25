A hostel warden has `n` students. Student `i` has the roll number `a[i]`. Two students can share a room only if both rules hold:

- the **sum** of their roll numbers is divisible by `k`, and
- the **difference** of their roll numbers is divisible by `m`.

A number `x` is **divisible** by `d` when `x = d · t` for some integer `t`. So `0` is divisible by every `d`.

**Count the pairs of students that can share a room.** A pair is two different students, and the order inside the pair does not matter. Two students with the same roll number are still two students.

Write the function `countRoomPairs(k, m, a)` (in Python and C: `count_room_pairs`).
