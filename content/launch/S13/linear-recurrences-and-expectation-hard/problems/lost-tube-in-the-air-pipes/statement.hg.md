**Station `1` se shuru hone wali tube ke desk tak pahunchne ke expected seconds batao, modulo `998244353`.** `n` stations hain, `1` se `n`, aur ek desk jiska number `0` hai.

Station `i` ke do outlets jagah `a[i]` aur `b[i]` tak jaate hain: desk, koi station, khud wahi, ya dono baar ek hi jagah. Station `i` par tube

- hamesha `t[i]` seconds rukti hai, aur
- phir `x[i] / (x[i] + y[i])` probability se `a[i]`, warna `y[i] / (x[i] + y[i])` se `b[i]` jaati hai, pehle se independent.

Pipes me time nahi lagta. Desk par safar khatam, aur har station se desk tak ja sakte hain.

Expected value `X/Y` (lowest terms) ke liye `X · Y^(-1) mod 998244353` print karo, jahan `Y^(-1)`, `Y` ka inverse modulo `998244353` hai. Saare tests me ye hota hai.

`expectedSeconds(t, a, x, b, y)` likho (Python aur C me: `expected_seconds`) jo ye number lautaye.
