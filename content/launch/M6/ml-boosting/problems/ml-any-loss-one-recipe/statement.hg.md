Ek farm office apne yield ke andaaze round by round sudharta hai. Row $i$ ka sahi jawab $y_i$ hai aur abhi ka andaaza $F_i$. Ek chhota tree har row ko pehle hi ek leaf mein daal chuka hai. Aage kya karna hai, ye is par tika hai ki office galti ko kaise ginta hai. $d_i = y_i - F_i$ ke saath ek row ka loss ye hai:

- `squared`: $\frac{1}{2} d^2$
- `absolute`: $|d|$
- `pinball`, `p` percent ke saath: $\frac{p}{100} d$ jab $d \ge 0$, aur $(1 - \frac{p}{100}) \cdot (-d)$ jab $d < 0$
- `huber`, $\delta$ = `p` ke saath: $\frac{1}{2} d^2$ jab $|d| \le \delta$, aur $\delta (|d| - \frac{\delta}{2})$ jab wo bada ho
- `logistic`, jahan $y$ 0 ya 1 hai: $\log(1 + e^{F}) - y F$, yahan $\log$ natural hai

**`one_round(kind, p, y, F, leaf, L)` likho.** Do float arrays return karo.

1. Har row ka **pull**: $F$ ke hisaab se uske loss ki slope ka minus.

$$r_i = -\frac{\partial\, \text{loss}(y_i, F_i)}{\partial F_i}$$

Loss ke kone par (`absolute` aur `pinball` mein $d = 0$) pull 0 hai.

2. Har leaf `0` se `L - 1` ka **step** $v$, yaani wo number jo uski saari rows ke $F$ mein judega:

- `squared`, `absolute`, `pinball`: wo $v$ jisse leaf ki rows ka kul loss sabse kam ho jab unke andaaze $F_i + v$ ban jaayein. Agar values ka poora tukda barabar achha ho, to `absolute` ke liye tukde ka **beech** lo aur `pinball` ke liye uski **sabse chhoti** value.
- `huber`: $m$ us leaf ka sabse achha `absolute` step hai, phir $v = m$ + $d_i - m$ ka mean, jahan har ek ko pehle $-\delta$ aur $\delta$ ke beech kaat diya jaata hai.
- `logistic`: $q_i = \frac{1}{1 + e^{-F_i}}$ ke saath,

$$v = \frac{\sum r_i}{\sum q_i (1 - q_i)}$$

aur $v = 0$ jab neeche ka sum $10^{-12}$ se kam ho.

Bina rows wali leaf ka step 0 hai. `leaf` mein har row ka leaf number hai aur `L` leaves ki ginti hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
