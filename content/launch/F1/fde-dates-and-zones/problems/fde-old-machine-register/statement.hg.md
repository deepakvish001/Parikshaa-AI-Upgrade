Ek crane rental company apna kaagaz ka register tumhare system mein la rahi hai. Kuch machines 1930 ke dashak ki hain aur gate par sirf dikhane ke liye khadi hain; kuch pichhle mahine aayi. Clerk ne har date din, mahina, saal ke kram mein likhi, aur saal zyadatar **do digit** mein: `14/08/98`. Tumhare pehle import ke baad 1962 mein kharidi crane "2062 mein kharidi" ho gayi, aur insurance wale ka phone aa gaya.

Is kaagaz ke baare mein do baatein pakki hain:

- Koi machine `today`, yaani import ke din, ke baad nahi kharidi gayi. Isliye `bought` in do digit wali **sabse nayi** date hai jo `today` ke baad ki nahi hai.
- Koi insurance machine kharidne se pehle khatam nahi hua. Isliye `insured_until` in do digit wali **sabse purani** date hai jo `bought` se pehle ki nahi hai.

Chaar digit mein likha saal jaisa likha hai waisa hi hai.

**`read_register(today, machines)` likho.** `today` text hai, jaise `2026-12-29`. Har machine ek dict hai: `id`, `bought` aur `insured_until`, jo us machine ke liye `None` hai jiska insurance kabhi hua hi nahi. Usi kram mein list return karo, har machine ke liye ek dict: `id`, `bought` aur `insured_until` (`YYYY-MM-DD` mein, ya `None`), aur `insured`: `True`, agar insurance `today` ko bhi chal raha hai. Uska aakhri din bhi chalta hua din hai.
