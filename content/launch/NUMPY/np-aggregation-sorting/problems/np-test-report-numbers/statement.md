A coaching class gives one test to `s` students and prints a few numbers under the result list. For the marks `x`:

- the **mean**;
- the **sample standard deviation**: add the squares of the distances from the mean, divide by `s - 1` (not by `s`), take the square root;
- the **cut-off**, the `p`-th percentile: sort the marks, go to position `(s - 1) * p / 100` (counting from 0), and if that position falls between two marks, move the same fraction of the way from the lower to the higher one;
- the number of students whose mark is **strictly above** the cut-off.

**Write `report(marks, p)`.** `marks` is a 1D integer NumPy array and `p` an integer. Return `(mean, sd, cut, above)`.
