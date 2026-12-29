Tumhare paas `n` readings `s` hain aur `m` values `t` wali ek pulse. Pulse me value `0` kho gayi hai aur uski jagah koi bhi reading ho sakti hai.

Pulse **start** `d` **par dikhti hai** agar ek integer `c` ho (negative ya zero bhi chalega) jisse har us position `i` par jahan `t[i] ≠ 0` hai, `s[d + i] = t[i] + c` ho. Yahan positions `0` se gini gayi hain, aur har start ka apna `c` ho sakta hai.

**Har wo start nikaalo jahan pulse dikhti hai.** Starts `1` se gin kar batao, yaani `d + 1`, badhte kram me.

Function `findPulse(s, t)` likho (Python aur C me: `find_pulse`) jo ye starts lautaye.
