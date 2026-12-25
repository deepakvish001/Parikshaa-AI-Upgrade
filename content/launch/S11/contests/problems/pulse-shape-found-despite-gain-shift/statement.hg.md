Asteroid defence centre ka ek radio dish `n` readings `s` record karta hai. Scientists ek jaani hui pulse dhoondh rahe hain, jo `m` values `t` me di hai. Pulse ki kuch values kho gayi hain: unhe `0` likha gaya hai aur unki jagah koi bhi reading ho sakti hai.

Receiver drift karta hai, isliye poori pulse ek hi anjaani matra se upar ya neeche ho kar aa sakti hai. Pulse **start** `d` **par dikhti hai** agar ek integer `c` ho (negative ya zero bhi ho sakta hai) jisse har us position `i` par jahan `t[i] ≠ 0` hai, `s[d + i] = t[i] + c` ho. Yahan positions `0` se gini gayi hain, aur har start ka apna `c` ho sakta hai.

**Har wo start nikaalo jahan pulse dikhti hai.** Starts `1` se gin kar batao, yaani `d + 1`, badhte kram me.

Function `findPulse(s, t)` likho (Python aur C me: `find_pulse`) jo ye starts lautaye.
