**C++ traps from this part:**

- **int sum overflow.** A sum or product inside a loop grows fast. If it can pass about 2 billion, use `long long` for the total.
- **endl in a big loop.** `endl` flushes the output every time and can make a program too slow. Print `"\n"` instead.
- **`<` against `<=`.** `for (int i = 0; i < n; i++)` and `for (int i = 1; i <= n; i++)` both run n times. Mixing them (`i = 0` with `<=`) runs n + 1 times.

**Java traps from this part:**

- **Scanner is slow** for big input. Use the `In` reader from our templates.
- **`String +=` in a loop** copies the whole string each time. Build output in a `StringBuilder` and print it once.
- **int sum overflow** happens the same way as in C++. Use `long` for big totals.
