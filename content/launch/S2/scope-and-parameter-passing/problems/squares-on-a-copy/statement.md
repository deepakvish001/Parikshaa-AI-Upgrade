In Ms. Iyer's physics lab, every group measures the length of a steel rod and writes down its **error**: how far the reading is from the true length, in micrometres. An error can be **positive** (too long), **negative** (too short) or **0**.

For the lab report she needs the **square** of every error. But the original errors must stay in the register **unchanged**, because the next class checks them again.

**Print the errors, then their squares, then the errors once more.** The third line proves that the original list was not touched.

Write the function `squaredCopy(a)`. It gets the list `a` and **returns a new list** of the same size, where box `i` holds `a[i] * a[i]`. It must **not change** `a`:

- C++: `vector<long long> squaredCopy(const vector<long long>& a)`;
- Java: `static long[] squaredCopy(long[] a)`. Remember that `a` is the caller's array, so `a[i] = ...` would change it;
- Python: `squared_copy(a)`.

The program around it prints all three lines, with single spaces. A square can be as big as 10^10, so it needs a 64-bit type.
