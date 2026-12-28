Ek cab app apne naye chat helper ko kai rivals ke saath duels mein test karta hai. Judge dono replies padhta hai aur win, tie ya loss bolta hai. Tie aadhi win gini jaati hai, isliye $n$ duels ke baad helper ka **share** hai

$$p = \frac{\text{wins} + 0.5 \cdot \text{ties}}{n}$$

Asli share $q$ pata nahi hai. 0 se 1 tak ki koi value $q$ duels par **fit** hoti hai jab dekha hua share usse zyada se zyada `z` typical errors door ho:

$$|p - q| \le z \sqrt{\frac{q(1 - q)}{n}}$$

Dhyan do ki typical error mein $q$ lagta hai, $p$ nahi. Jo bhi values fit hoti hain, wo milkar ek hi range banati hain, `low` se `high` tak.

**`luck_or_win(wins, ties, losses, z, width)` likho.** Pehle teen 1-D integer arrays hain, har rival ki ek jagah. Chaar arrays return karo:

- `low` aur `high`, range ke do sire;
- `verdict`: `1` agar `low` 0.5 se upar hai, `-1` agar `high` 0.5 se neeche hai, warna `0` (luck ho sakta hai);
- `extra`: sabse chhoti whole number, 0 ya upar, ki **aur** kitne duels ke baad `high - low` zyada se zyada `width` hoga, agar share theek $p$ hi rahe.

Agar ek bhi duel nahi hua, to har $q$ fit hota hai, aur `extra` ke liye share 0.5 maana jaata hai. Inputs ko mat badalna.
