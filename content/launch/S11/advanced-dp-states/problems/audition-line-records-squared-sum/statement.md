`n` actors wait in a line for an audition. Actor `i` has a voice level `a[i]`. The director calls **some** of them on stage. The called actors sing one by one, in their order in the line.

An actor gets **applause** if their voice is strictly louder than the voice of every called actor who sang before. The first called actor always gets applause. Let `r` be the number of applauses of one audition.

**Add up `r · r` over all `2^n` ways to choose who is called**, and give the sum modulo `1000000007`.

Write the function `sumSquaredRecords(n, a)` (in Python and C: `sum_squared_records`) that returns it.
