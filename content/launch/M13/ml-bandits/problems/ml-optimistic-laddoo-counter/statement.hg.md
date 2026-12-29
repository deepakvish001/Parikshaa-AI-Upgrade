`k` counters par `T` rounds tak UCB1 rule chalao aur regret nikaalo.

**`hopeful_visits(marks, c)` likho.** `marks` shape `(k, T)` ka integer array hai, marks 0 se 10 tak. Counter `a` ki **pehli** visit `marks[a, 0]` deti hai, doosri `marks[a, 1]`, aur aise hi, round koi bhi ho.

Rounds $t = 1, 2, \dots, T$ numbered hain.

- Round 1 se $k$ tak counters 1 se $k$ ek-ek baar, order mein. $T < k$ ho to round $T$ ke baad ruko.
- Har agle round mein counter $a$ ko ye score do:

$$H_a = m_a + c \sqrt{\frac{\ln t}{n_a}}$$

$m_a$ counter $a$ par ab tak ka average mark, $n_a$ wahan ki visits, $t$ ab khela jaane wala round, $\ln$ natural log. Sabse bade score par jao. `1e-9` ke andar wale scores barabar; **sabse chhota counter number** jeetta hai.

**Regret**: counters mein se kisi ke pehle $T$ marks ka sabse bada jod, minus asal mein mile marks. Ye negative bhi ho sakta hai.

**Har round ke counter (0 se gina) wala array aur regret return karo.**
