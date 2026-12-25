Ek airline apne pilots ko level `0` se `n` tak rate karti hai. Pilot ek baar me ek simulator check deta hai. Level `i < n` par diya check chaar me se ek tarah khatam hota hai:

- `a_i` percent chance se pilot level `i + 1` par chadh jaata hai;
- `b_i` percent chance se pilot level `i - 1` par utar jaata hai;
- `c_i` percent chance se pilot seedha level `0` par gir jaata hai;
- warna pilot level `i` par hi rehta hai.

**Har query `(s, t)` ke liye, jisme `s < t` hai, batao ki level `s` wale pilot ko pehli baar level `t` pahunchne tak expected kitne checks dene padenge.** Ise modulo `998244353` print karo: expected value `P/Q` ko us prime ke modulo `P · Q^(-1)` likha jaata hai.

Function `expectedChecks(levels, queries)` likho (Python aur C me: `expected_checks`) jo har query ki value lautaye.
