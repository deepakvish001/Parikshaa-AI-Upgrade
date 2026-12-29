Dawa dukaanon ki ek chain jaan-na chahti hai ki har city mein uske kitne patients hain. Uski sheets mein `Bangalore`, `B'lore`, `BENGALURU` aur `blr` likha hai, aur report chaar cities dikhati hai. Upar se `Aurangabad` ek city Maharashtra mein hai aur doosri Bihar mein.

Chain ne naamon ki ek book banayi hai. `book["states"]` har official state ko uski doosri spellings ki list se jodta hai. `book["cities"]` cities ki list hai, har ek mein `name`, `state` aur `also`, yaani doosri spellings ki list. Official naam khud bhi hamesha ek spelling hai.

**`find_place(city, state, book)` likho.** `city` aur `state` do cells hain, jaise type hue. Ek dict return karo jisme official `city` aur `state` hon:

1. Do spellings ek hain jab unke letters aur digits ek hon. `&` ka matlab `and` hai. Bade letters, spaces aur baaki saare signs nahi gine jaate.
2. State dhoondo. Cell khaali hai ya book mein nahi hai, to state pata nahi hai.
3. Book ki wo cities lo jinki ye spelling hai. State pata ho, to sirf us state wali rakho.
4. **Theek ek** city bache, to uska naam aur uska state return karo.
5. Warna `city` `None` hai, aur `state` official state hai, ya `None` agar pata nahi.
