Har subah do chidiyon A aur B mein se **ek** hostel ke peeche baith kar bolti hai. Subah $i$ ko wo $m_i$ awaazein nikalti hai, jinmein se $s_i$ lambi hain. Chidiya A probability $a$ se lambi awaaz nikalti hai, chidiya B probability $b$ se, har awaaz apne aap mein alag. Koi subah probability $q$ se A ki hoti hai. Kisi ne nahi dekha ki kaunsi chidiya thi.

$a$, $b$ aur $q$ ke diye hue andaazon se shuru karo aur ye round `rounds` baar dohrao:

1. Har subah ke liye abhi ki values se $r_i$ nikalo, yaani wo chidiya A hone ki probability:

$$r_i = \frac{q \, a^{s_i} (1 - a)^{m_i - s_i}}{q \, a^{s_i} (1 - a)^{m_i - s_i} + (1 - q) \, b^{s_i} (1 - b)^{m_i - s_i}}$$

2. In $r_i$ se teeno values nayi banao:

$$a = \frac{\sum_i r_i s_i}{\sum_i r_i m_i}, \quad b = \frac{\sum_i (1 - r_i) s_i}{\sum_i (1 - r_i) m_i}, \quad q = \frac{1}{n} \sum_i r_i$$

3. Agar $a$ ka denominator `1e-9` se kam hai, to $a$ apni purani value rakhta hai; $b$ ke liye bhi yahi. Phir $a$, $b$ aur $q$ ko 0.001 se 0.999 ke beech clip karo.

**`learn_two_birds(longs, totals, a, b, q, rounds)` likho.** `longs` aur `totals` length `n` ke 1-D integer arrays hain. Aakhri $a$, $b$ aur $q$ return karo. Ek subah mein hazaaron awaazein ho sakti hain, isliye upar ki powers float ke liye bahut chhoti ho sakti hain; jawab tab bhi sahi hona chahiye.
