A big laboratory sends sample tubes through air pipes. There are `n` stations, `1` to `n`, and one collection desk, numbered `0`. The label of a tube is torn off, so the stations push it on at random.

Station `i` has exactly two outlets. They lead to the places `a[i]` and `b[i]`, which can be the desk, any station, the station itself, or twice the same place. A tube at station `i`

- always spends `t[i]` seconds there, and
- then goes to `a[i]` with probability `x[i] / (x[i] + y[i])` and to `b[i]` with probability `y[i] / (x[i] + y[i])`, whatever happened before.

The pipes themselves take no time. At the desk the tube is found, and its trip ends. From every station it is possible to reach the desk.

The tube starts at station `1`. **Find the expected number of seconds until it is at the desk, modulo `998244353`.** The expected value is a fraction `X/Y` in lowest terms; print `X · Y^(-1) mod 998244353`, where `Y^(-1)` is the inverse of `Y` modulo `998244353`. In all tests this inverse exists.

Write the function `expectedSeconds(t, a, x, b, y)` (in Python and C: `expected_seconds`) that returns this number.
