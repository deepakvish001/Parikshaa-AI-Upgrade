A teacher has `m` old answer sheets that are already discussed with the children, and `n` new ones. Each sheet is a list of `d` marks, one for each question. For every new sheet she wants the old sheet that is **most like it**, so that she can reuse her remarks.

"How far apart" two sheets $a$ and $b$ are is measured by the **Euclidean distance**: take the gap in every question, square it, add the squares, take the root:

$$\text{dist}(a, b) = \sqrt{\sum_{q=1}^{d} (a_q - b_q)^2}$$

Here $a_q$ is the mark of sheet $a$ in question $q$. Equal sheets have distance 0.

**Write `closest_sheet(new, old)`.** `new` has shape `(n, d)` and `old` has shape `(m, d)`; both hold whole numbers as floats. Return two arrays of shape `(n,)`: the row number of the closest old sheet (rows count from 0) and its distance. If several old sheets are equally close, take the **smallest** row number.

**Mind the memory.** There can be 2000 old sheets, 1800 new ones and 100 questions. An array with a number for every new sheet, old sheet and question would need about 2.9 GB. The program may use 512 MB. A table of shape `(n, m)` fits easily.

**Mind the time too.** These sizes give 360 million gaps, far too many for a plain Python loop over every one.
