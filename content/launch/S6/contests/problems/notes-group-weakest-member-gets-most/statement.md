Exams are near, and `n` students of a hostel want to form a study group. There are `m` **note pairs**: the two students of pair `i`, `a_i` and `b_i`, have `w_i` pages of notes that help each other.

A **group** is any non-empty set of students. Inside a group, the **support** of a member is the total number of pages of all his note pairs whose other student is **also in the group**. The **strength** of a group is the support of its weakest member, that is, the smallest support in it.

**Find the largest strength any group can have, and the largest number of students in a group of that strength.**

Write the function `bestGroup(n, m, a, b, w)` (in Python and C: `best_group`) that returns the strength and the number of students.
