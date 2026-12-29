Each stamp packet holds one stamp of one of `n` designs, every design with the same chance, independently. You want all `n` designs. A stamp whose design you already have is a **spare**, and any `d` spares can be traded for **one design of your choice that you are missing**. You stop buying as soon as your designs plus the swaps your spares can pay for reach `n`. Now you have `h` different designs and `r` spares.

**Find the expected number of further packets you buy, modulo `998244353`.** The **expected value** is the probability-weighted average. The answer is a fraction `a / b`; print `a × b⁻¹ mod 998244353`, where `b × b⁻¹ ≡ 1 (mod 998244353)`.

Write the function `expectedPackets(n, d, h, r)` (in Python and C: `expected_packets`) that returns this number.
