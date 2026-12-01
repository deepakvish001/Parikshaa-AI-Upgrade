Narmada hostel is sending its students for the annual group photo. The photographer, Joseph uncle, plans every wing of the hostel the same way: the student of **median height** stands in the centre, and everyone close to that height stands in the middle row around him.

The new laser height meter at the gate measures heights in **micrometres** (1 millimetre is 1000 micrometres), so a student of 1.65 metres reads 1650000.

For a wing of `n` students, sort the heights in increasing order and number them from 1. The **lower median** is the height at position `(n + 1) / 2`, rounded down. For an odd `n` it is the middle height. For an even `n` there are two middle heights, and the lower median is the **smaller** one.

Joseph uncle also gives a number `d`. A student of height `h` goes to the middle row if `|h - m| ≤ d`, where `m` is the lower median. A student exactly `d` away **counts**. The median student counts too.

**For each wing, print the lower median and the number of students in the middle row.**

Write two functions:

- `lowerMedian(a)` (in Python and C: `lower_median`; in C it also takes `n`) returns the lower median using **quickselect** with a **random pivot**. It may reorder `a`.
- `countWithin(a, m, d)` (in Python and C: `count_within`; in C it also takes `n`) returns how many heights are at most `d` away from `m`.

Some wings are listed in sorted order, some in reverse, some with the tallest student first and the rest sorted, and in some every student has the same height. Your quickselect must stay fast on all of them.
