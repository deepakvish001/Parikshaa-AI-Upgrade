After the board exams, the exam cell of Kendriya Vidyalaya No. 2 receives the answer sheets in bundles. Every sheet has a sheet number. Mr. Iyer must arrange each bundle in rising order of sheet number before it goes to the checkers.

The bundles are not random. A bundle from one hall arrives **already sorted**. A bundle that was stacked upside down arrives **reversed**. Two halls packed back to back arrive **rising and then falling**. A re-check bundle carries the **same number** on every sheet, and some bundles hold only two or three different numbers.

**Sort the sheet numbers and print them in rising order.** Equal numbers are all printed.

Write it as your own quick sort, and make it survive these bundles:

- `partition3(a, lo, hi, v)` (in Python `partition3(a, v)`, which returns three new lists; in C `partition3(a, lo, hi, v, &lt, &gt)`): split `a[lo..hi]` into the items `< v`, `== v` and `> v`, and return where the equal block starts and ends.
- `quickSort3(a, lo, hi)` (in Python `quick_sort3(a)`, which returns a new sorted list; in C `quick_sort3`): choose the pivot `v` **at random** from the range, split with `partition3`, and sort the two outer parts. Recurse into the smaller part and loop on the bigger one, so the recursion stays shallow.

A quick sort with a fixed pivot (the first, last or middle item) or with a two-way split runs out of time on some of these bundles. Your language's library sort is also accepted, but the point of this problem is to see why a careless quick sort fails, and to write one that does not.
