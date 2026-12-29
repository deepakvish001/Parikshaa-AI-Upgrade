Predict which meters will fail (1) or not (0), training on old rows with answers and predicting new rows without them. Some columns **leak**, and you are not told which.

- Leaky columns were filled in only **after** the answer was known. In the new rows they hold something unrelated to the answer, such as 0 everywhere or a left-over value. You do not know how many there are.
- The other columns are honest: they behave the same in old and new rows. But no honest column is good alone. Each says only a little, and they have to work together. A column may rise or fall with the answer, columns have very different sizes, and some hold one value everywhere.

A model on every column was right on 99 of 100 old rows, but on new rows did little better than a coin.

**Write `predict_new(old, answer, new)`.** `old` is a float array of shape `(n, d)`, `answer` a 1-D array of `n` zeros and ones, `new` a float array of shape `(u, d)` with the same columns. **Return `u` predictions**, each 0 or 1. Do not change the inputs.

**The bar:** in every test, at least 85 of 100 new rows, counted over all cases of the test, must be right. Any method that gets there is accepted. Always giving the same answer gets about 50, the model on every column often about 60, and the best honest column alone about 75.
