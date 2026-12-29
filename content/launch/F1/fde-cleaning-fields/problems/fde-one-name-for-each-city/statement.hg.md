Type ki hui city aur state ke official naam dhoondo.

Dawa dukaanon ki ek chain city ke hisaab se patients ginti hai, par sheets mein ek hi city ke liye `Bangalore`, `B'lore`, `BENGALURU` aur `blr` likha hai. Aur `Aurangabad` ek city Maharashtra mein hai aur doosri Bihar mein.

**`find_place(city, state, book)` likho.** `city` aur `state` do cells hain, jaise type hue. `book["states"]` har official state ko uski doosri spellings ki list se jodta hai. `book["cities"]` cities ki list hai, har ek mein `name`, `state` aur `also`, yaani doosri spellings. Official naam bhi hamesha ek spelling hai.

1. Do spellings ek hain jab unke letters aur digits ek hon. `&` ka matlab `and` hai. Bade letters, spaces aur baaki saare signs nahi gine jaate.
2. State dhoondo. Cell khaali hai ya book mein nahi hai, to state pata nahi hai.
3. Is spelling wali cities lo. State pata ho, to sirf us state wali rakho.

**Ek dict return karo jisme `city` aur `state` hon:** **theek ek** city bache to uska aur uske state ka naam. Warna `city` `None` hai, aur `state` official state hai, ya `None` agar pata nahi.
