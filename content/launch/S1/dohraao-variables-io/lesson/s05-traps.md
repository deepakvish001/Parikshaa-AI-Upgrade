**C++ traps from this part:**

- A local variable with no value holds **garbage**: always give a value.
- Signed overflow is undefined: use `long long` and `1LL *` before it can happen.
- `pow` returns a double; `(int) pow(10, 2)` can become 99. Multiply instead.
- `endl` flushes every time: use `"\n"`.
- `getline` right after `cin >>` reads an empty line: use `getline(cin >> ws, s)`.
- Doubles print as `7`, not `7.00`, unless you use `fixed << setprecision(2)`.

**Java traps from this part:**

- Big literals need `L`: `10000000000L`.
- The cast goes on an operand: `(long) a * b`, not `(long) (a * b)`.
- `"Total " + a + b` joins text; put brackets around sums.
- `Math.round` returns a `long`; `printf("%.2f%n", x)` for fixed decimals.
- Never `Scanner` for big inputs; use the `In` box.
