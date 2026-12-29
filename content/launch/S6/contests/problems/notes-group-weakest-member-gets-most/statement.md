**Find the largest strength any group can have, and the largest number of students in a group of that strength.**

- There are `n` students and `m` **note pairs**. The two students of pair `i`, `a_i` and `b_i`, have `w_i` pages of notes that help each other.
- A **group** is any non-empty set of students.
- The **support** of a member is the total pages of all their note pairs whose other student is **also in the group**.
- The **strength** of a group is the smallest support among its members.

Write `bestGroup(n, m, a, b, w)` (in Python and C: `best_group`) that returns the strength and the number of students.
