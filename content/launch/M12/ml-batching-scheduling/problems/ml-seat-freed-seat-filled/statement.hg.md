**Static** aur **continuous** batching simulate karo aur dekho dono `b` slots kitne achhe use karte hain.

Time steps 1, 2, 3, … me chalta hai. Har step me slot wali har request ko **ek** token milta hai; request i ko `need[i]` chahiye, phir wo nikal jaati hai. Wo step `arrive[i]` ke ant me aati hai, to pehla token step `arrive[i] + 1` ya baad me. Requests input order me wait karti hain; `arrive` kabhi girta nahi.

Step se pehle slots bharna:

- **Static** (group): nayi requests tabhi jab **saare** slots khaali: aa chuki waiting wali, zyada se zyada `b`. Koi wait na kare to server idle. Group me khaali hua slot group ki aakhri request tak khaali.
- **Continuous** (slot dar slot): har khaali slot agli aa chuki waiting request leta hai.

Slot step me **used** hai jab token de. Har tareeke ke liye:

$$\text{use} = \frac{\text{all tokens}}{b \cdot \text{last step in which a token is made}}$$

**`two_ways(arrive, need, b)` likho.** `(group_end, group_use, slot_end, slot_use)` return karo: har tareeke me har request ka khatam hone ka step, aur use. Aakhri token se pehle ke idle steps ginte hain.
