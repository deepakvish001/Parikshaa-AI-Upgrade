**Har start `s = d, d + 1, ..., n - 1` ke liye alarm tak ke expected minutes batao, modulo `998244353`.**

Float marks `0, 1, ..., n` par chalta hai. Har minute ek mark: mark `i` se `u[i] / (u[i] + v[i])` probability se upar `i + 1`, warna neeche `i - 1`.

**High mark** ab tak ka sabse ooncha mark hai; wo kabhi neeche nahi aata. Alarm bajta hai aur experiment khatam

- jab float high mark se theek `d` marks neeche ho, ya
- jab float mark `n` par pahunche.

Shuru me float `s` par hai, aur high mark bhi `s`.

Expected value `X/Y` (lowest terms) ke liye `X · Y^(-1) mod 998244353` print karo, jahan `Y^(-1)`, `Y` ka inverse modulo `998244353` hai. Saare tests me ye hota hai.

`minutesUntilAlarm(n, d, up, down)` likho (Python aur C me: `minutes_until_alarm`) jo ye `n - d` numbers lautaye.
