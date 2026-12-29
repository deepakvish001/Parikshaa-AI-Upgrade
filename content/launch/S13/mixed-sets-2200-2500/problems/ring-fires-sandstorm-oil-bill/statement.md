**Find the expected value of the sum of all `n` numbers in the report, modulo `M = 998244353`.** `n` fires burn on a round wall; fire `i` has `a[i]` litres of oil. Fires `i` and `i + 1` are neighbours, and so are `n` and `1`.

A storm puts out fires one by one until none is left. Each time the next one is chosen at random among those still burning, all equally likely.

Just **before** a fire goes out, take its **chain**: itself and all fires reachable from it through burning neighbours, in both directions. If their oil adds up to `T`, write `T²` (`T · T`) in the report.

The value is a fraction `P / Q`; return `x` with `0 ≤ x < M` and `x · Q ≡ P (mod M)`.

Write `expectedReport(a)` (in Python and C: `expected_report`) that returns `x`.
