**`missing_parents(schools, sections, children, known)` likho**: pata karo ki kaunse bachche load ho sakte hain, aur baaki rows kis missing school, section ya sibling ka intezaar kar rahi hain.

Block office do sheets upload karta hai, sections aur bachche. Kal har lautaye gaye bachche ka ek message aaya, aur sabka matlab ek hi tha: ek section kisi ne daala hi nahi tha. Office jaanna chahta hai ki **kya nahi hai**.

- `schools`: zile ke school codes ki list.
- `sections`: dicts jinmein `row`, `school` aur `section` hain.
- `children`: dicts jinmein `row`, `id`, `school`, `section` aur `sibling` (bhai ya behen ki ID, ya `None`) hain.
- `known`: un bachchon ki IDs jo pichhle saal se system mein hain.

Niyam:

1. Jis section row ka school `schools` mein nahi, wo chhodi jaati hai. **School** missing hai.
2. Jis bachche ka school `schools` mein nahi, wo chhoda jaata hai. **School** missing hai; section ke baare mein kuch mat kaho.
3. Baaki har bachche ko **wahi school aur wahi section** wali section row chahiye. Na ho to bachcha chhoda jaata hai, aur wo section missing hai, `school/section` likha hua, jaise `GPS-04/B`.
4. Baaki har bachcha andar jaata hai. Uska `sibling` ho to wo `known` mein ho, ya isi sheet ka aisa bachcha ho jo khud bhi **andar jaata** hai, upar ya neeche. Warna bachcha phir bhi andar jaata hai, par sibling missing hai.
5. Chhode gaye bachche ke sibling ke baare mein kuch mat kaho.

**Ek dict return karo**:

- `load`: andar jaane wale bachchon ke row numbers, sheet ke kram mein;
- `missing`: har missing cheez ka ek dict, jismein `what` (`school`, `section` ya `child`), `value`, `sections` aur `children` hain. Aakhri do har sheet ki un rows ke numbers hain jo use maangti hain, sheet ke kram mein. Pehle saare schools, phir sections, phir children, har group `value` ke text se sorted.
