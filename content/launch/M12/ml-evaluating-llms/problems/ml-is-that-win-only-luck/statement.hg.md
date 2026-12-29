Batao ki naye chat helper ka win share asli hai ya luck, asli share ki confidence range ke saath.

Judge win, tie ya loss kehta hai. Tie aadhi jeet ginta hai, to $n$ duels ke baad helper ka **share** hai

$$p = \frac{\text{wins} + 0.5 \cdot \text{ties}}{n}$$

Asli share $q$ pata nahi. 0 se 1 ki value $q$ duels me **fit** hai jab dikha share usse zyada se zyada `z` typical errors door ho:

$$|p - q| \le z \sqrt{\frac{q(1 - q)}{n}}$$

Typical error me $q$ lagta hai, $p$ nahi. Saari fit values ek lagaataar range banati hain, `low` se `high`.

**`luck_or_win(wins, ties, losses, z, width)` likho.** Pehle teen 1-D integer arrays hain, har rival ki ek jagah. Chaar arrays return karo:

- `low` aur `high`, range ke do sire;
- `verdict`: `low` 0.5 se upar ho to `1`, `high` 0.5 se neeche ho to `-1`, warna `0` (luck ho sakta hai);
- `extra`: **aur** duels ki sabse chhoti whole ginti (0 ya zyada), jiske baad `high - low` zyada se zyada `width` ho, agar share theek $p$ rahe.

Koi duel hi na ho to har $q$ fit hai, aur `extra` ke liye share 0.5 maana jaata hai. Inputs ko mat badalna.
