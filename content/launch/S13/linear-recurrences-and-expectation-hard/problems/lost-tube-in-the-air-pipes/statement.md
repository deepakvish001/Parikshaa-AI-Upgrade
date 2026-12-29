**Find the expected number of seconds until a tube starting at station `1` reaches the desk, modulo `998244353`.** There are `n` stations, `1` to `n`, and a desk numbered `0`.

Station `i` has two outlets to places `a[i]` and `b[i]`: the desk, any station, itself, or twice the same place. A tube at station `i`

- always spends `t[i]` seconds there, and
- then goes to `a[i]` with probability `x[i] / (x[i] + y[i])`, else to `b[i]` with probability `y[i] / (x[i] + y[i])`, independent of the past.

Pipes take no time. The trip ends at the desk, and every station can reach it.

For an expected value `X/Y` in lowest terms print `X · Y^(-1) mod 998244353`, where `Y^(-1)` is the inverse of `Y` modulo `998244353`. In all tests it exists.

Write `expectedSeconds(t, a, x, b, y)` (in Python and C: `expected_seconds`) that returns this number.
