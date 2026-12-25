Liquid ke ek lambe column me kaanch ka ek float chalta hai. Column par neeche se upar tak marks `0, 1, ..., n` hain. Har minute float ek mark chalta hai: mark `i` se wo `u[i] / (u[i] + v[i])` probability se upar `i + 1` par jaata hai, warna neeche `i - 1` par.

Ek chhoti ring **high mark** dikhati hai, yaani ab tak float jis sabse oonche mark par pahuncha hai. Float jab ring se upar jaata hai to use upar dhakelta hai, aur ring kabhi neeche nahi aati. Alarm bajta hai aur experiment khatam hota hai

- jab float high mark se theek `d` marks neeche ho, ya
- jab float mark `n` par pahunch jaaye.

Shuru me float mark `s` par hai, aur high mark bhi `s` hai.

**Har start `s = d, d + 1, ..., n - 1` ke liye alarm tak minutes ki expected ginti batao, modulo `998244353`.** Expected value lowest terms me ek fraction `X/Y` hai; `X · Y^(-1) mod 998244353` print karo, jahan `Y^(-1)`, `Y` ka inverse hai modulo `998244353`. Saare tests me ye inverse hota hai.

Function `minutesUntilAlarm(n, d, up, down)` likho (Python aur C me: `minutes_until_alarm`) jo ye `n - d` numbers lautaye.
