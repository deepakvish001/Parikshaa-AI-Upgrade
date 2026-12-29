A tree has `n` aisles and `n - 1` passages. You start at aisle `1` with a book to put back. In a minute that you start in aisle `v`, exactly one of these happens:

- with probability `x[v]` percent the job is over at the end of that minute;
- with probability `y[v]` percent you are called, and at the end of the minute you are back at aisle `1`;
- otherwise you walk to one of the aisles joined to `v`, each with the same chance. If there is no joined aisle, you stay.

**Find the expected (average) number of minutes until the book is put back**, counting the last minute. Each minute depends only on the aisle where you are.

The answer is a fraction `p/q`. Print `p * q^-1 mod 998244353`, where `q^-1` is the number with `q * q^-1 = 1 (mod 998244353)`. The tests are such that no division by zero modulo `998244353` happens.

Write the function `libraryMinutes(n, a, b, x, y)` (in Python and C: `library_minutes`), where passage `i` joins `a[i]` and `b[i]`.
