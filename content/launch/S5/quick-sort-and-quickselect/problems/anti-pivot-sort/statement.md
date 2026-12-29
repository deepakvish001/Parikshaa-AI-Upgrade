**Sort `n` sheet numbers and print them in rising order**, equal ones included.

The inputs are not random: some are **already sorted**, **reversed**, **rising then falling**, all the **same number**, or only two or three different numbers. Write your own quick sort that survives them:

- `partition3(a, lo, hi, v)` (in Python `partition3(a, v)`, which returns three new lists; in C `partition3(a, lo, hi, v, &lt, &gt)`): split `a[lo..hi]` into items `< v`, `== v` and `> v`, and return where the equal block starts and ends.
- `quickSort3(a, lo, hi)` (in Python `quick_sort3(a)`, which returns a new sorted list; in C `quick_sort3`): choose the pivot `v` **at random** from the range, split with `partition3`, and sort the two outer parts. Recurse into the smaller part and loop on the bigger one, so recursion stays shallow.

A quick sort with a fixed pivot (first, last or middle) or a two-way split runs out of time on some inputs. Your language's library sort is also accepted, but the point is to write a quick sort that does not fail.
