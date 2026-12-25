Ek badi laboratory sample tubes ko hawa ke pipes se bhejti hai. `n` stations hain, `1` se `n`, aur ek collection desk hai, jiska number `0` hai. Ek tube ka label phat gaya hai, to stations use random tareeke se aage bhejte hain.

Station `i` ke theek do outlets hain. Wo jagah `a[i]` aur `b[i]` tak jaate hain, jo desk, koi bhi station, khud wahi station, ya dono baar ek hi jagah ho sakti hai. Station `i` par tube

- hamesha `t[i]` seconds rukta hai, aur
- phir `x[i] / (x[i] + y[i])` probability se `a[i]` par aur `y[i] / (x[i] + y[i])` probability se `b[i]` par jaata hai, pehle jo bhi hua ho.

Pipes me koi time nahi lagta. Desk par tube mil jaata hai, aur uska safar khatam. Har station se desk tak pahunchna mumkin hai.

Tube station `1` se shuru karta hai. **Desk tak pahunchne ke seconds ki expected ginti batao, modulo `998244353`.** Expected value lowest terms me ek fraction `X/Y` hai; `X · Y^(-1) mod 998244353` print karo, jahan `Y^(-1)`, `Y` ka inverse hai modulo `998244353`. Saare tests me ye inverse hota hai.

Function `expectedSeconds(t, a, x, b, y)` likho (Python aur C me: `expected_seconds`) jo ye number lautaye.
