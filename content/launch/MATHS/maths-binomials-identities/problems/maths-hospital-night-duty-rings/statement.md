**For each asked `n`, count the ways `n` nurses can pass their files so that every ring has at least `k` nurses.** Print each count modulo `1000000007`.

- Each nurse holds one file, gives it to exactly one nurse and receives exactly one. She may give to herself only if the rule allows it.
- Following a file from nurse to nurse brings you back to the start. This closed circle is a **ring**, and its size is the number of nurses in it.
- With `k = 1` anything goes; with `k = 2` nobody keeps her own file.
- Two ways differ if some nurse gives to a different nurse.

Write the function `countRings(k, queries)` (in Python and C: `count_rings`) that returns the answers in order.
