Ek dukaan ne `n` Rakhi gift packets banaye. Packet `i` ka number `a[i]` tha. Bhejne se pehle dukaandaar ne ek **secret code** `x` chuna, jahan `0 ≤ x < 2^30`, aur har packet par `a[i] ^ x` (bitwise XOR) likh diya.

Ab wo `x` bhool gaya hai. Use sirf saare naye numbers ka **sum** `S` yaad hai.

**Batao kitne codes `x` theek sum `S` dete hain, aur unme sabse chhota code kaun sa hai.**

Function `secretCodes(n, S, a)` likho (Python aur C me: `secret_codes`) jo ginti aur sabse chhota code lautaye. Koi code fit na ho to ginti `0` aur code `-1` hai.
