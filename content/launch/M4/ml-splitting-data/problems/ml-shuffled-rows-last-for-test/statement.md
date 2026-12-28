An electricity office in Nagpur keeps its meter rows colony by colony. A model will learn from one part of the rows, the **train** pile, and be judged on the rest, the **test** pile. If the list is cut as it stands, the test pile holds only the last colonies. So the office mixes the rows first and cuts afterwards.

You get the mixing as a list `order`: the row at place `i` of the mixed list is row number `order[i]` of the office list. Rows are numbered from 0.

The size of the test pile comes from `percent`:

1. Take `percent` percent of the `n` rows, rounded to the nearest whole number. An exact half goes **up**, so 2.5 becomes 3.
2. If this gives 0, use 1. If it gives `n`, use `n - 1`. Both piles hold at least one row.

**Write `split_rows(rows, order, percent)`.** `rows` is a 2-D array with one meter row per line. The **last** rows of the mixed list are the test pile and all rows before them are the train pile. Return the two 2-D arrays `train, test`, each in the order of the mixed list. Do not change the inputs.

The program around your function reads the cases and prints both piles.
