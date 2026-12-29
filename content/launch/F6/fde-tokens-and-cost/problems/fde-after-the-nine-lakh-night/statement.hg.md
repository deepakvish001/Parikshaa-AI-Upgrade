Aisa guard banao jo homework helper ke model calls ka roz ka kharcha roke, aur do lines par message bheje.

Ek raat ek loop subah tak model se wahi baat poochta raha, aur bill nau lakh rupaye ka aaya. Ab maalik chahte hain ki pehli line par message jaaye aur doosri par kharcha band ho.

**Class `SpendGuard(soft, hard, tell)` likho.** Saara paisa poore paise mein hai, `soft ≤ hard`. Har din ka apna total hai: us din ka wo kharcha jo aa chuka hai.

- `allow(day, worst)` har call se pehle poocha jaata hai. `worst` wo sabse zyada kharcha hai jo is call mein lag sakta hai. Din ka total aur `worst` milakar `hard` se **zyada na ho** to **`True` return karo**, warna `False`. `worst` total mein nahi judta. Roki gayi call ke baad usi din chhoti call phir bhi aa sakti hai.
- `spent(day, cost)` batata hai ki call asal mein kitne ki padi. Ise `day` ke total mein jodo, yaani us din mein jab call **shuru** hui thi. Ye der se aa sakta hai, jab agle din ki calls poochi jaa rahi hon.

`tell(kind, day, total)` diya hua hai aur message bhejta hai. Har kind aur din ke liye ise zyada se zyada ek baar call karo:

- `tell("warn", day, total)` jaise hi din ka total `soft` tak pahunche (theek `soft` bhi chalega), us total ke saath jo abhi bana.
- `tell("stop", day, total)` din ki pehli roki gayi call par, us din ke total ke saath.
