Ek telegraph office me `n` operators hain. Operator `i` ke paas key `a[i]` hai, `0` se `P−1` tak ka number, jahan `P` ek **prime** hai. Kai operators ki key same ho sakti hai.

Jab do alag operators `i < j` saath me message bhejte hain, to uska **signal** `(a[i] · a[j]) mod P` hota hai.

**Har signal `r = 0, 1, ..., P−1` ke liye gino ki kitne pairs `i < j` use banate hain.** Ginti badi ho sakti hai, isliye har ginti modulo `998244353` do.

Function `signalCounts(P, keys)` likho (Python aur C me: `signal_counts`) jo ye `P` numbers kram se lautaye.
