The electricity office of Jodhpur wants to know which meters will fail next month. It has old rows with the **answer** (1: the meter failed, 0: it did not) and new rows without it. Each column is one number about a meter.

A first model used every column. It was right on 99 of 100 old rows, but on new rows it did little better than a coin. The reason is now known: some columns were filled in only **after** the answer was known. In the new rows these columns hold something that has nothing to do with the answer, such as 0 everywhere or a left-over value. Nobody has written down which columns they are, or how many.

The other columns are honest: they behave the same way in old and new rows. But no honest column is good alone. Each says only a little about the answer, and they have to work together. A column may rise or fall with the answer, columns have very different sizes, and some hold one value everywhere.

**Write `predict_new(old, answer, new)`.** `old` is a float array of shape `(n, d)`, `answer` a 1-D array of `n` zeros and ones, `new` a float array of shape `(u, d)` with the same columns. Return `u` predictions, each 0 or 1. Do not change the inputs.

**The bar:** in every test, at least 85 of 100 new rows, counted over all cases of the test, must be right. Any method that gets there is accepted. Always giving the same answer gets about 50, the first model often about 60, and the best honest column alone about 75.

The program around your function reads the cases and prints your predictions.
