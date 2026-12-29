Word scores par min-p filtering lagao: bachne wale words gino, aur wo sabse kam temperature dhoondo jahan kaafi words bachein.

Temperature $T > 0$ par score $s_i$ wale word $i$ ki chance hai

$$q_i(T) = \frac{\exp(s_i / T)}{\sum_j \exp(s_j / T)}$$

$0 < m \le 1$ wala **floor** $m$ kamzor words ko bahar karta hai: word $i$ bachta hai jab uski chance best word ki chance ke $m$ guna se **kam nahi** ho,

$$q_i(T) \ge m \cdot \max_j q_j(T)$$

Setting number `r` me temperature `temps[r]`, floor `floors[r]` aur chaahi ginti `needs[r]` hai. Uske liye do jawab do:

- us temperature aur floor par kitne words bachte hain;
- wo **sabse kam temperature** jahan us floor ke saath kam se kam `needs[r]` words bachein. Ye `temps[r]` par nirbhar nahi. 0 se upar har temperature par kaafi words bachein to jawab `0`. Kisi temperature par na bachein to jawab `-1`.

**`floor_survivors(scores, temps, floors, needs)` likho.** Chaaron 1-D arrays hain; `needs` me whole numbers. Counts ka array aur sabse kam temperatures ka array return karo. Inputs ko mat badalna. Settings itni zyada hain ki har ek ke liye saari chances nikaalna mumkin nahi.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
