EM se do chidiyon ke long call ke chances seekho, jab ye kabhi nahi dikhta ki kaunsi chidiya boli.

Subah $i$ ko chidiya A ya B mein se ek $m_i$ calls karti hai, unme $s_i$ lambi. A lambi call probability $a$ se karti hai, B $b$ se, har call alag; subah A ki hone ki probability $q$. $a$, $b$, $q$ ke guesses se `rounds` baar ye dohraao:

1. Har subah ke liye A hone ki probability:

$$r_i = \frac{q \, a^{s_i} (1 - a)^{m_i - s_i}}{q \, a^{s_i} (1 - a)^{m_i - s_i} + (1 - q) \, b^{s_i} (1 - b)^{m_i - s_i}}$$

2. Teeno nayi values:

$$a = \frac{\sum_i r_i s_i}{\sum_i r_i m_i}, \quad b = \frac{\sum_i (1 - r_i) s_i}{\sum_i (1 - r_i) m_i}, \quad q = \frac{1}{n} \sum_i r_i$$

3. $a$ ka denominator `1e-9` se kam ho to $a$ purani value rakhe; $b$ ke liye bhi. Phir $a$, $b$, $q$ ko 0.001 se 0.999 mein clip karo.

**`learn_two_birds(longs, totals, a, b, q, rounds)` likho.** `longs` aur `totals` `n` lambai ke 1-D integer arrays hain. **Aakhri $a$, $b$, $q$ return karo.** Ek subah mein hazaaron calls ho sakti hain, isliye powers float ke liye bahut chhoti ho sakti hain; jawab tab bhi sahi ho.
