The post office sells sealed stamp packets. Each packet holds one stamp of one of `n` designs, every design with the same chance, independently of earlier packets. Meena wants all `n` designs in her album.

A stamp whose design is already in the album is a **spare**. At the swap counter, any `d` spares can be traded for **one design of her choice that she is missing**. She stops buying as soon as the designs in the album, plus the number of swaps her spares can pay for, reach `n`.

Right now her album has `h` different designs and she holds `r` spares.

The **expected value** of the number of packets is its long-run average over all the ways the buying can go.

**Find the expected number of further packets she buys, modulo `998244353`.** The answer is a fraction `a / b`; print `a × b⁻¹ mod 998244353`, where `b × b⁻¹ ≡ 1 (mod 998244353)`.

Write the function `expectedPackets(n, d, h, r)` (in Python and C: `expected_packets`) that returns this number.
