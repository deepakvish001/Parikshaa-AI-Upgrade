Ek language model mein `b` **slots** hain. Time steps 1, 2, 3, … mein chalta hai. Ek step mein slot mein baithi har request ko **ek** token milta hai. Request i ko `need[i]` tokens chahiye, phir wo slot chhod deti hai. Wo step `arrive[i]` ke ant mein aati hai, isliye use pehla token step `arrive[i] + 1` ya baad mein mil sakta hai. Requests input ke kram mein rukti hain, aur `arrive` kabhi ghatta nahi.

Step se pehle slots bharne ke do tareeke hain:

- **Ek baar mein ek group** (static): nayi requests tabhi aati hain jab **saare** slots khaali hon. Tab aage ki waiting requests saath aati hain, jitni aa chuki hain, zyada se zyada `b`. Koi waiting na ho to server kisi ke aane tak khaali baitha rehta hai. Group ke beech jo slots khaali hote hain, wo uski aakhri request khatam hone tak khaali rehte hain.
- **Slot dar slot** (continuous): har step se pehle har khaali slot agli waiting request leta hai jo aa chuki hai.

Slot us step mein **used** hai jisme wo token deta hai. Dono tareekon ke liye:

$$\text{use} = \frac{\text{all tokens}}{b \cdot \text{last step in which a token is made}}$$

**`two_ways(arrive, need, b)` likho.** `(group_end, group_use, slot_end, slot_use)` return karo: har tareeke ke liye ek array, jisme wo step hai jab har request ko aakhri token milta hai, aur use. Aakhri token se pehle ke khaali steps bhi use mein gine jaate hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
