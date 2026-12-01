**The question:** the values come in any order, with repeats. What is the longest run of consecutive integers that are all present? Sorting answers it in O(n log n). A set answers it in O(n).

**The idea.** Put every value in a set. A value x is the **start** of a run when `x - 1` is not in the set. Only from a start, walk up: x + 1, x + 2, and so on, while the next value is in the set. The run length is the number of steps plus 1.

**Why it is O(n).** Every distinct value lies in exactly 1 run, and only the start of that run walks over it. So all the walks together take fewer steps than there are distinct values. Add n checks of `x - 1`, and the total is O(n) on average.

**The slow version** walks from every x, not only from starts. For the values 1, 2, ..., n, the walk from 1 takes n - 1 steps, the walk from 2 takes n - 2, and so on. That is about n²/2 steps, or 2·10^10 for n = 2·10^5.

**Repeats.** If a start appears 2 times, walking from it 2 times repeats the work. With n/2 copies of 1 and the run 1 to n/2, that is about n²/4 steps again. The fix: walk from each start once. Loop over the distinct values, or keep a second set `started`, as worked example 1 does. Looping over an `unordered_set` or a `HashSet` gives no fixed order, and C++ and Java print in different orders. So worked example 1 loops over the input and skips what it has already walked.

**Worked example 1.** A sleeper coach in Jhansi lists its booked berths in booking order: `23 5 24 7 6 40 25 8 5 41 22 24 60 7 26`. That is 15 bookings but 12 distinct berths, because 5, 7 and 24 were booked 2 times by mistake. The starts are 5, 40, 22 and 60: none of 4, 39, 21 or 59 is booked. The blocks are 5..8, 40..41, 22..26 and 60..60, and the longest has 5 berths.

The program also counts walk steps. Walking from every booking takes 23 steps. Walking only from starts takes 8: 12 distinct berths minus 4 blocks.

> **Note:** The same check finds the end of a run: x is an end when `x + 1` is not in the set. Counting the starts counts the runs.
