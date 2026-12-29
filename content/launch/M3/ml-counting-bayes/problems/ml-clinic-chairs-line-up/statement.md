Count the ordered and unordered ways to seat `k` of `n` people.

There are `n` patients, all different, and `k` numbered chairs. Every chair gets one patient; nobody sits on two.

- **Line-ups:** order matters (Anu on chair 1 and Bala on chair 2 differs from the swap).
- **Groups:** only who sits counts.

With 3 patients and 2 chairs there are 6 line-ups but 3 groups.

**Write `seat_counts(n, k)`.** Two whole numbers in.

**Return two whole numbers: the line-ups, then the groups.**

- If `k` is more than `n`, both are 0.
- If `k` is 0, both are 1 (one way: seat nobody).

Counts can have hundreds of digits and must be **exact**. Python's `int` has no size limit; NumPy integers and floats do. The surrounding program reads the cases and prints the results.
