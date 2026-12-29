**`keep_supported(sentences, sources, need, facts)` likho: jawab ke sirf wo sentences rakho jinhe unke apne sources sahara dete hain.**

Helper ne likha "Guests may stay overnight [2]." Source 2 kehta hai ki wo **nahi** ruk sakte.

- `sentences`: dicts, jinme `text` aur `marks` hain, yaani source numbers ki list.
- `sources`: texts ki list; source 1 pehla hai.
- `need`: percent mein ek number.
- `facts(text)` diya hua hai. Wo ek dict lautata hai:
  - `words`: uske words ka set, `the` ya `is` jaise chhote words ke bina;
  - `numbers`: uske numbers ka set, text ki tarah; `1,500` yahan `"1500"` hai;
  - `no`: `True` agar usme `not`, `no`, `never`, `cannot` ya `without` hai;
  - `points`: `True` agar wo `It`, `This`, `That`, `These` ya `They` se shuru hota hai.

Niyam:

1. **Marks.** Khaali `marks` wala sentence us **agle** sentence ke marks leta hai jiske paas kuch hain. Uske baad hi, jis number ka source nahi, use chhod do.
2. **Sahara.** Ek source sahara deta hai agar usme sentence ka **har** number hai, uske kam se kam `need` percent words hain, aur wahi `no` hai. Do sources jinme aadha aadha ho, mil kar sahara nahi dete.
3. **Hat jaata hai** wo sentence jise uska koi source sahara nahi deta. Wo bhi jo `points` kare, agar theek uske pehle wala sentence hat gaya ho.

**`{"kept": kept, "dropped": dropped}` return karo.** `kept` mein har bache hue sentence ka dict hai, kram se: uska `text`, aur `marks` mein sirf sahara dene wale numbers, har ek ek baar, apne kram mein. `dropped` mein hataye gaye sentences ki jagah hai, 0 se gini hui.
