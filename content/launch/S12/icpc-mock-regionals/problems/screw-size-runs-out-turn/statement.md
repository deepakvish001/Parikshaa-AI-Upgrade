A workshop bin holds screws of `m` sizes: `c_i` screws of size `i`. A robot takes screws out one at a time. Each time, every screw still in the bin is equally likely to be taken. It goes on until the bin is empty.

A size **runs out** at the moment its last screw is taken.

**For every `k` from `1` to `m`, find the probability that size `1` is the `k`-th size to run out.**

Print each probability modulo `998244353`: a fraction `p/q` is written as `p · q⁻¹ mod 998244353`, where `q⁻¹` is the number with `q · q⁻¹ = 1` modulo `998244353`.

Write the function `runOutChances(c)` (in Python and C: `run_out_chances`) that returns the `m` values.
