In a hospital, `n` nurses each hold one patient file. At shift change every nurse gives her file to exactly one nurse and receives exactly one file. A nurse may only give to herself if the rules below allow it.

If you follow a file from nurse to nurse (who gives to whom, then who she gives to, and so on), you come back to the start. This closed circle is a **ring**, and its size is the number of nurses in it. The matron's rule: **every ring must have at least `k` nurses**. With `k = 1` anything goes; with `k = 2` nobody keeps her own file.

**For each asked `n`, count the ways to pass the files so that the rule holds.** Two ways differ if some nurse gives to a different nurse. Print each count modulo `1000000007`.

Write the function `countRings(k, queries)` (in Python and C: `count_rings`) that returns the answers in order.
