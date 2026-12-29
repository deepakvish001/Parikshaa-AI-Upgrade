**Find the smallest and the largest of `n` readings in one walk over the array.**

The readings are whole numbers from -1000000000 to 1000000000, and bigger means hotter.

Write one function `coldestAndHottest` that finds **both**:

- In C++, `coldestAndHottest(a, lo, hi)` takes `lo` and `hi` as reference parameters (`long long&`) and puts the answers in them.
- In Java and JavaScript, `coldestAndHottest(a)` returns a small array `{lo, hi}`.
- In Python, `coldest_and_hottest(a)` returns the pair `(lo, hi)`. In C, `coldest_and_hottest` writes them through two pointers.

The surrounding program prints `lo` and `hi` on one line, separated by a space. There is at least 1 reading; with only 1, it is both.
