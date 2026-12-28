Ek text likhne wala model har word ko score deta hai. Temperature $T > 0$ par word $i$ ka chance, jiska score $s_i$ hai, ye hai:

$$q_i(T) = \frac{\exp(s_i / T)}{\sum_j \exp(s_j / T)}$$

Ek **floor** $m$, jahan $0 < m \le 1$, kamzor words ko hata deta hai: word $i$ tab bachta hai jab uska chance sabse achhe word ke chance ke $m$ guna ke **barabar ya zyada** ho,

$$q_i(T) \ge m \cdot \max_j q_j(T)$$

Scores ki ek hi list ke liye bahut saari settings ka jawab dena hai. Setting number `r` mein temperature `temps[r]`, floor `floors[r]` aur chahiye wali ginti `needs[r]` hai. Uske do jawab do:

- us temperature aur floor par kitne words bachte hain;
- wo **sabse kam temperature** jis par us floor ke saath kam se kam `needs[r]` words bachen. Ye `temps[r]` par nirbhar nahi hai. Agar 0 se upar har temperature par itne words bachte hain to jawab `0` hai. Agar kisi temperature par nahi bachte to jawab `-1` hai.

**`floor_survivors(scores, temps, floors, needs)` likho.** Chaaron 1-D arrays hain; `needs` mein poore numbers hain. Counts ka array aur sabse kam temperatures ka array return karo. Inputs ko mat badalna. Settings itni zyada hain ki har ek ke liye saare chances nikaalna sambhav nahi.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
