**Worked example 2: the Surajkund dancers.** 12 dancers stand in a line, each in a costume of one colour. A photographer wants a group of neighbours that shows at least m different colours. **What is the smallest group that does it?** If no group can, print -1.

The clue is "the smallest group size that works". Ask the question with a yes or no answer: `ok(L)` = "does some window of exactly L dancers show at least m colours?" It is monotone: if a window of L works, add 1 more dancer next to it and it still works. So the row of answers is F F F T T T, and we want the first true. The check is a fixed window of length L with a count array: add the dancer who comes in, remove the one who leaves, and keep `distinct`. That is O(n), so the whole search is O(n log n).

The brute force tries every start and walks right until it has m colours: O(n²). The program runs both on the 12 dancers for m = 4, 5 and 6, and then on 300 random lines made by the same generator in C++ and Java. For m = 6 there are only 5 colours in total, so the answer is -1: `ans` starts at -1 and is never set.

> **Note:** A variable window also solves this in O(n). Binary search on the answer turns a "smallest length" question into a fixed window you already trust. When you are unsure of the window rule, it is the safer path in a contest.

**Worked example 3: the sweet shop register.** A shop in Mathura writes the id of every sweet sold. Ids go up to 10^9. The owner wants a list: the sweets ordered by how many were sold, most first, and on a tie the smaller id first. The program reads 3 tests from input.

The clue is "how many of each": a hash map of counts. Then "ordered by count, ties by id" is a sort with a comparator on the (id, count) pairs. The program also builds the same list a 2nd way: sort the ids, count each run of equal ids, then a stable sort by count keeps the runs in id order. Both lists agree on every test. Knowing 2 tools for 1 job matters: when a hash map is attacked or too slow, sort-then-scan is the fallback.

The C++ map uses a safe hash, and the Java code shuffles before `Arrays.sort`. Section 5 explains both.

**Dry run.** Here is the range question of worked example 1 step by step: the sorted times, and "how many trains from 540 to 720?"

| step | x | lo | hi | mid | t[mid] | t[mid] >= x? | ans |
|---|---|---|---|---|---|---|---|
| 1 | 540 | 0 | 11 | 5 | 610 | yes, hi = 4 | 5 |
| 2 | 540 | 0 | 4 | 2 | 545 | yes, hi = 1 | 2 |
| 3 | 540 | 0 | 1 | 0 | 480 | no, lo = 1 | 2 |
| 4 | 540 | 1 | 1 | 1 | 545 | yes, hi = 0 | 1 |
| 5 | 721 | 0 | 11 | 5 | 610 | no, lo = 6 | 12 |
| 6 | 721 | 6 | 11 | 8 | 720 | no, lo = 9 | 12 |
| 7 | 721 | 9 | 11 | 10 | 905 | yes, hi = 9 | 10 |
| 8 | 721 | 9 | 9 | 9 | 830 | yes, hi = 8 | 9 |

The first search ends with `ans = 1` and the second with `ans = 9`, so 9 - 1 = 8 trains. Each search took 4 steps for 12 values, because 2^4 = 16 ≥ 12. In the player, cover the `ans` column and work it out before you press play.
