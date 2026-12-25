A shop packed `n` Rakhi gift packets. Packet `i` had the number `a[i]`. Before sending them out, the shopkeeper chose a **secret code** `x` with `0 ≤ x < 2^30`, and wrote `a[i] ^ x` (bitwise XOR) on every packet.

He has forgotten `x`. He remembers only the **sum** `S` of all the new numbers.

**Find how many codes `x` give exactly the sum `S`, and the smallest such code.**

Write the function `secretCodes(n, S, a)` (in Python and C: `secret_codes`) that returns the count and the smallest code. If no code fits, the count is `0` and the code is `-1`.
