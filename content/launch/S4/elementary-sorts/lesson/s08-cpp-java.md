**C++:**

- `swap(a[i], a[j])` is built in (from `<utility>`, included by `<bits/stdc++.h>`). It works for `int`, `string`, a `struct` and anything else that can be moved.
- `vector<int> a` as a parameter is a **copy**: the sort inside the function does not change the caller's vector. Pass `vector<int>& a` to sort the caller's data in place. Worked example 1 takes a copy on purpose, so each call starts fresh.
- Do not name your own function `swap`: it clashes with `std::swap` when you write `using namespace std;`.
- A count of swaps or shifts can reach n(n - 1)/2. For n = 10^5 that is about 5 · 10^9, more than an `int` holds. Use `long long`.

**Java:**

- There is no `swap` for primitives. Write it out: `int t = a[i]; a[i] = a[j]; a[j] = t;`.
- A method `static void swap(int x, int y)` cannot work: Java passes an `int` **by value**, so the method swaps its own copies and the array does not change. A method that takes the array does work: `static void swap(int[] a, int i, int j)`.
- An array parameter is a reference: sorting it inside a method changes the caller's array. Use `a.clone()` when you need the original too.
- For objects, the same 3-line swap moves references. `Rec t = a[i]; a[i] = a[j]; a[j] = t;` is cheap even for big records.
- Use `long` for swap counts, for the same reason as C++.

**Both:** the loop bounds are the same in both languages. In bubble sort, the inner loop runs while `j + 1 < n - i`, so `a[j + 1]` is always inside. In insertion sort, test `j >= 0` **before** `a[j] > key`: with `&&`, the second test is skipped when the first is false, so `a[-1]` is never read.

> **Note:** In Java, `Arrays.sort(int[])` is not stable and does not need to be: 2 equal `int` values cannot be told apart. Stability matters only for records, and there `Arrays.sort` on objects is stable. Selection sort on records is not, in either language.
