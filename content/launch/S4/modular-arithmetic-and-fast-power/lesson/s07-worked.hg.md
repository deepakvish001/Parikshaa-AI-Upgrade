Hal kiye udaharan 1 se 3 un sections me hain jo wo sikhaate hain. Yahan sab bagal-bagal hain, 4th ke saath, taaki tum 1 chunkar phir se chala sako.

| program | section | kya karta hai | kya dikhaata hai |
|---|---|---|---|
| udaharan 1: bade x par ek polynomial | negative ka ilaaj | x ki 6 values par P(x) = 3x^3 − 5x^2 + 7x − 2 ke liye Horner, term by term check | pehle x reduce, negative coefficients ke liye `norm`, `(a - b + MOD) % MOD` |
| udaharan 2: chhoti aur bahut badi powers | binary exponentiation | 3^45, 3^(10^18) aur uske 84 multiplications, 1000 pairs par loop vs recursion, prime 10^18 + 9 ke mod me powers | invariant loop, `1 % m`, `__int128` aur double-and-add |
| udaharan 3: inverses aur C(n, r) | division ka sawaal | inverses, fractions, 12 wala jaal, exponent reduction aur 0 wala jaal, factorial tables | Fermat, mod M − 1, neeche chalta `invFact` |
| udaharan 4: dance routines | yahi section | 10^18 tak ke n ke liye 3 × 3 matrix power se w(n) | matrices par binary exponentiation |
| dry-run program | dry run | 3^45 mod M, har bit ki 1 line | loop, kadam-kadam |

**Hal kiya udaharan 4: dance routines.** Ek dancer n steps ki seedhi chadhta hai. Har move ya to 1-step walk hai, ya 2 styles me 2-step jump, ya 3 styles me 3-step leap. Kitne routines theek n steps chadhte hain, mod M? Aakhri move dekho: w(n) = w(n − 1) + 2w(n − 2) + 3w(n − 3), jahan w(0) = 1 (khaali routine), w(1) = 1 aur w(2) = 1 + 2 = 3. Loop n steps me w(n) deta hai. n = 10^6 ke liye theek, n = 10^18 ke liye namumkin.

Binary exponentiation wale section ka matrix T window [w(k), w(k − 1), w(k − 2)] ko 1 step aage le jaata hai. To [w(n), w(n − 1), w(n − 2)] = T^(n − 2) · [w(2), w(1), w(0)], aur w(n) T^(n − 2) ki top row guna [3, 1, 1] hai. Program T^(n − 2) ko `powMod` wale loop se hi banata hai: `mul` 3 × 3 matrices ka guna karta hai, aur identity start hai. Product ki har entry 3 terms ka jod hai. Program har term ke baad `% MOD` leta hai, to har partial jod lagbhag 1.1 · 10^18 se neeche rehta hai. Wo matrix jawab ko n ≤ 2000 ke har n ke liye loop se check karta hai, phir 100 matrix products ke baad w(10^18) print karta hai: 60 squarings aur 40 multiplications, kyunki 10^18 − 2 me 60 bits hain aur unme se 40 1 hain.

**Pehle andaaza lagao.** w(3) = 3 + 2 · 1 + 3 · 1 = 8 aur w(4) = 8 + 6 + 3 = 17. Udaharan 1 me P(10) = 3000 − 500 + 70 − 2 = 2568. Udaharan 2 me b = 45 kitne loops leta hai? 6, kyunki 45 me 6 bits hain. Udaharan 3 me 1/4 kya print hota hai? 250000002, kyunki 4 · 250000002 = 1000000008.

**Inhe badlo.** Udaharan 1 me `norm(ci)` ki jagah `ci` likho: P(2) abhi bhi 16 hai, par P(M) −2 print karta hai aur check MISMATCH kehta hai. Udaharan 2 me `1 % m` ki jagah `result = 1` se shuru karo: `2^0 mod 1` 1 print karta hai. Udaharan 3 me exponent ko `MOD - 1` ki jagah `MOD` se reduce karo: 2^(10^18) ki 2 values ab nahi milti. Udaharan 4 me `mul` ke andar ka `% MOD` hata do: entries 9.2 · 10^18 ke paar jaati hain, aur check n ≤ 2000 ke liye 1949 mismatches paata hai.
