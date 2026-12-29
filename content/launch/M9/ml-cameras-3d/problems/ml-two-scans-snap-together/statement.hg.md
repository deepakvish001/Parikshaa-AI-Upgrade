Shaam ke 3D point scan ko subah ke scan par align karo, na milne wale points ignore karte hue.

**Motion** ek 3 × 3 rotation $R$ aur shift $t$ hai; wo shaam ke point $p$ ko, **jaisa diya gaya**, $R p + t$ par le jaata hai. $R$ = identity, $t = 0$ se shuru karke dohraao:

1. **Pair.** Har shaam ke point ko abhi ke motion se hilao. Uska partner sabse paas ka subah ka point hai (tie mein chhota index). Kai points ka ek partner ho sakta hai.
2. **Trim.** Sirf sabse kam doori wale `keep` pairs rakho (tie mein chhota shaam index).
3. **Check.** Pichhle round jaise hi shaam points usi partners ke saath rakhe gaye to ruko. Pehla round kabhi nahi rukta.
4. **Fit.** Motion ko rakhe pairs $(p, q)$ ke best motion se badlo: wo $R$, $t$ jiska ye sabse kam ho

$$\sum \|R\,p + t - q\|^2$$

$R$ asli rotation hona chahiye (determinant $1$, kabhi $-1$ nahi). Ye fit number `rounds` tha to bhi ruko.

**`snap_scans(evening, morning, keep, rounds)` likho.** `evening` `(n, 3)`, `morning` `(m, 3)`. Return karo:

- aakhri fit ke `R` `(3, 3)` aur `t` `(3,)`;
- kitne fits hue;
- error: aakhri fit mein use hue pairs par, us fit ke motion se $\|R\,p + t - q\|^2$ ke mean ka root.

Scan poora flat bhi ho sakta hai. Inputs ko mat badalna.
