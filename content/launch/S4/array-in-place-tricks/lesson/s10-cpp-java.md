**C++:**

- In cyclic sort, compute the seat first: `int j = a[i] - 1;`, then `swap(a[i], a[j]);`. The call `swap(a[i], a[a[i] - 1])` happens to work, since both references are taken before the swap. A hand-written swap breaks: after `a[i] = a[a[i] - 1];`, the next `a[a[i] - 1]` uses the **new** `a[i]`. A saved index avoids the trap in every form.
- A function that gets a `const vector<int>&` cannot mark. Take a copy, or restore with `abs` or `% n` before you return.
- `abs(INT_MIN)` overflows. Sign marking is safe only for positive values.

**Java:**

- There is no `swap` for array cells. Use a temp: `int t = a[i]; a[i] = a[j]; a[j] = t;`, with `j` computed before you change `a[i]`.
- Offset marking `a[a[i] % n] += n` can reach about n · n, which passes `Integer.MAX_VALUE` once n is above 46340. Use a `long[]`, or the sign trick.
- Read the real value every time: `Math.abs(a[i])` for signs, `a[i] % n` for offsets.
- In the majority vote, `2 * real > n` can overflow for a huge n. `real > n / 2` is the same test with integer division, and it never overflows.

> **Note:** In both languages, test cyclic sort on an input with a copy. That is where `i != j` instead of `a[i] != a[j]` loops forever.
