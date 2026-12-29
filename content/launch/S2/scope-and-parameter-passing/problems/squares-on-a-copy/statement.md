You get a list of errors, and each can be **positive**, **negative** or **0**. **Print the errors, then their squares, then the errors once more.** The original list must stay **unchanged**, and the third line proves it.

Write the function `squaredCopy(a)`. It gets the list `a` and **returns a new list** of the same size, where box `i` holds `a[i] * a[i]`. It must **not change** `a`:

- C++: `vector<long long> squaredCopy(const vector<long long>& a)`;
- Java: `static long[] squaredCopy(long[] a)`. Remember that `a` is the caller's array, so `a[i] = ...` would change it;
- Python: `squared_copy(a)`.

The program around it prints all three lines, with single spaces. A square can be as big as 10^10, so it needs a 64-bit type.
