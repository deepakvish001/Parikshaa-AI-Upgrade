On freshers' night, `n` students dance in several lines. Students are numbered `1` to `n`.

Each student holds the shoulders of the student **directly in front**. `ahead[i]` is the number of the student in front of student `i`, or `0` if student `i` leads a line. No two students hold the same person.

The host wants to call someone by their place from the **back** of a line.

**Take the line that student `x` is in. Find the number of the student who is `k`-th from the back of that line.** The last student of the line is number `1` from the back. If the line has fewer than `k` students, the answer is `-1`.

Write the function `fromBack`. It gets `ahead`, `x` and `k` and returns that student's number.
