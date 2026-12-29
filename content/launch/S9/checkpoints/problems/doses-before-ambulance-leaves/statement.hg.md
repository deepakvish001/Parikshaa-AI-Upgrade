**Wo sabse late minute batao jab pharmacist milana shuru kare aur har dose minute `D` tak taiyaar ho.** Wo minute `0` se pehle shuru nahi kar sakti. Agar minute `0` par shuru karna bhi der hai, to jawab `-1` hai.

- `n` doses hain. Dose `i` `mix[i]` minutes tak milayi jaati hai. Phir pack karne se pehle use `rest[i]` minutes rakhna padta hai. Packing me time nahi lagta.
- Ek baar me ek hi dose milti hai, beech me ruke bina. Doses kisi bhi order me mil sakti hain.
- Rakhi hui dose ko uski zaroorat nahi, isliye doosri milate waqt kitni bhi doses rakhi reh sakti hain.

Function `latestStart(D, mix, rest)` likho (Python aur C me: `latest_start`) jo ye minute lautaye.
