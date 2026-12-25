Ek chemist ke paas `n` gram ka ek crystal aur ek cutting machine hai. Machine ki setting `i` ek whole number hai, kam se kam `2`. Setting **clean** hai agar `1` se bada koi square number use divide nahi karta. Yani `2`, `3`, `6` aur `10` clean hain, par `4`, `12` aur `18` nahi.

Agar uska crystal `m` gram ka hai, to wo koi bhi clean setting `i ≤ m` le sakti hai. Machine crystal ko `⌊m / i⌋` gram ke `i` barabar pieces me kaatti hai, aur baaki dust ban jaata hai. Wo ek piece rakhti hai aur baaki phenk deti hai. Phir wo us piece ko isi tarah dobara kaat sakti hai.

Wo kabhi bhi ruk sakti hai, pehle cut se pehle bhi. Uska **log** use ki gayi settings ki list hai, usi order me. Khaali log bhi gina jaata hai, aur lists alag hon to do logs alag hain.

**Kitne alag logs ho sakte hain, modulo `1000000007`, ye batao.**

Function `countLogs(n)` likho (Python aur C me: `count_logs`) jo ye number lautaye.
