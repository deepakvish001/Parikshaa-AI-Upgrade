A library has `n` aisles joined by `n - 1` passages, so that there is exactly one way between any two aisles. An intern has one returned book to put back. He starts at the desk, which is aisle `1`.

He lives minute by minute. In a minute that he starts in aisle `v`, exactly one of these happens:

- with probability `x[v]` percent he finds the right gap on a shelf, and the job is over at the end of that minute;
- with probability `y[v]` percent the librarian calls him, and at the end of the minute he is back at aisle `1`;
- otherwise he walks to one of the aisles joined to `v`, each with the same chance. If there is no joined aisle, he stays.

**Find the expected (average) number of minutes until the book is put back**, counting the last minute. He remembers nothing, so every minute depends only on the aisle where he is.

The answer is a fraction `p/q`. Print `p * q^-1 mod 998244353`, where `q^-1` is the number with `q * q^-1 = 1 (mod 998244353)`. The tests are such that no division by zero modulo `998244353` happens.

Write the function `libraryMinutes(n, a, b, x, y)` (in Python and C: `library_minutes`), where passage `i` joins `a[i]` and `b[i]`.
