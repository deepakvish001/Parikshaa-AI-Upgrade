Ek block office do sheets saath mein upload karta hai: apne schools ke sections, aur bachche. Kal 61 bachche 61 messages ke saath lauta diye gaye, aur sabka matlab ek hi tha: ek school ka section `B` kisi ne daala hi nahi tha. "Hamein ye batao ki **kya nahi hai**," office kehta hai, "aur kaunsi rows uska intezaar kar rahi hain."

**`missing_parents(schools, sections, children, known)` likho.**

- `schools` un school codes ki list hai jo zile ke paas hain.
- `sections` dicts ki list hai jinmein `row`, `school` aur `section` hain.
- `children` dicts ki list hai jinmein `row`, `id`, `school`, `section` aur `sibling` hain. `sibling` bhai ya behen ki ID hai, ya `None`.
- `known` un bachchon ki IDs ki list hai jo pichhle saal se system mein hain.

Niyam:

- Jis section row ka school `schools` mein nahi, wo chhodi jaati hai.
- Jis bachche ka school `schools` mein nahi, wo chhoda jaata hai. Jo nahi hai wo **school** hai, aur bachche ke section ke baare mein kuch nahi kehte.
- Jis bachche ka school hai, use **wahi school aur wahi section** wali section row chahiye. Na ho to bachcha chhoda jaata hai, aur jo nahi hai wo ye section hai, `school/section` likha hua, jaise `GPS-04/B`.
- Baaki har bachcha andar jaata hai. Uska `sibling` ho to wo ID `known` mein ho, ya isi sheet ke aise bachche ki ho jo khud bhi **andar jaata** hai, upar ya neeche. Warna bachcha phir bhi andar jaata hai, par jo nahi hai wo sibling hai.
- Chhode gaye bachche ke sibling ke baare mein kuch nahi kehte.

Ek dict return karo:

- `load`: andar jaane wale bachchon ke row numbers, sheet ke kram mein;
- `missing`: har na hone wali cheez ka ek dict, jismein `what` (`school`, `section` ya `child`), `value`, `sections` aur `children` hain. Aakhri do un rows ke numbers hain, dono sheets mein, jo use maangti hain, sheets ke kram mein. Pehle saare schools, phir sections, phir children, har group `value` se, text ke kram mein.
