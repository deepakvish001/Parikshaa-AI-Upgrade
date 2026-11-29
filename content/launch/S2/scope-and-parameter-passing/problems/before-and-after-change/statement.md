It is Sports Day at Vidya Niketan School. `n` students stand in a row, numbered `1` to `n` from the left, and every student already has some **points**. Points can be **negative**, because the judges take points away for a foul.

During the day the judges announce `q` changes. A change `l r x` means: **every student from position `l` to position `r`, both ends included, gets `x` points.** A negative `x` is a penalty.

After the last change, the scoreboard shows two things:

- the **points of every student**, in the order of the row;
- the **smallest** and the **biggest** points in the row.

**Print the final points, then the smallest and the biggest value.**

Write two functions:

- `addRange(a, l, r, x)` must **change the caller's list** `a`: add `x` to positions `l..r`. It returns nothing. In C++: `void addRange(vector<long long>& a, int l, int r, long long x)`; in Java: `static void addRange(long[] a, int l, int r, long x)`.
- `minAndMax(a)` gives back **two answers**. In C++: `void minAndMax(const vector<long long>& a, long long& lo, long long& hi)`; in Java: `static long[] minAndMax(long[] a)` returns `{lo, hi}`; in Python: `min_and_max(a)` returns the pair `lo, hi`.

The program around them reads the input, calls `addRange` once for every change, calls `minAndMax` once and prints the answers. Positions are 1-based. With `n` and `q` at most 2000, it is fine to add `x` to every position of a change one by one. Points can pass 2^31 − 1, so use 64-bit types.
