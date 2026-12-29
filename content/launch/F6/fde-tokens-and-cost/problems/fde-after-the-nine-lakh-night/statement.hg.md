Ek raat homework helper mein ek loop subah tak model se wahi baat poochta raha. Bill nau lakh rupaye ka aaya. Tuition company ke maalik ab har din ke liye do lines chahte hain: pehli line par kisi ko message jaaye, doosri line par helper kharcha band kar de.

**Class `SpendGuard(soft, hard, tell)` likho** jisme do methods hon. Saara paisa poore paise mein hai, `soft ≤ hard`.

- `allow(day, worst)` har call se pehle poocha jaata hai. `worst` wo sabse zyada kharcha hai jo is call mein lag sakta hai. Us din ka ab tak ka total aur `worst` milakar `hard` se **zyada na ho** to `True` return karo, warna `False`. Roki gayi call ka kuch kharcha nahi, aur usi din baad mein chhoti call phir bhi aa sakti hai.
- `spent(day, cost)` tab bataya jaata hai jab vendor batata hai ki call asal mein kitne ki padi. Ise `day` ke total mein jodo, yaani us din mein jab call **shuru** hui thi.

Kharcha der se pata chalta hai: shaam ki call ka kharcha tab aa sakta hai jab agle din ki calls poochi jaa rahi hon. Isliye har din ka apna total hai. Sirf wahi kharcha gino jo aa chuka hai; `worst` ko jodkar nahi rakhna.

`tell(kind, day, total)` message bhejta hai, aur daswa message koi nahi padhta. Har kind aur din ke liye ise zyada se zyada ek baar call karo:

- `tell("warn", day, total)` jaise hi din ka total `soft` tak pahunche (theek `soft` bhi chalega), us total ke saath jo abhi bana.
- `tell("stop", day, total)` din ki pehli roki gayi call par, us din ke total ke saath.
