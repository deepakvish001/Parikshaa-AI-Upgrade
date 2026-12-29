Har query ke liye nikaalo ki level `s` se pehli baar level `t` tak pahunchne me expected kitne tests lagte hain.

Levels `0` se `n` tak hain. Ek baar me ek test hota hai. Level `i < n` par test chaar me se ek tarah khatam hota hai:

- `a_i` percent chance se level `i + 1` par upar;
- `b_i` percent chance se level `i - 1` par neeche;
- `c_i` percent chance se seedha level `0` par;
- warna level `i` par hi.

**Har query `(s, t)`, jahan `s < t`, ke liye tests ki expected ginti lautao.** Jawab modulo `998244353` do: expected value `P/Q` ko `P · Q^(-1)` modulo us prime ke roop me.

Function `expectedChecks(levels, queries)` likho (Python aur C me: `expected_checks`) jo har query ki ek value lautaye.
