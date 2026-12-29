Ek row se record banao, jisme har field wo pehli choice leta hai jiski conditions sahi hon.

Haar banane wala karkhana making charge gram par, piece par ya bilkul nahi likhta. Customer ka staff aise rules chahta hai: "`Basis` agar `gm` hai to `Rate` lo; kuch na likha ho to 450 lo".

**`map_row(mapping, row)` likho.** `row` ek dict hai, column se text ya `null` tak. `mapping` fields ki list hai, har ek dict jisme `to`, `choices` aur kabhi `default` hai. Choice mein `take` (column) ya `value` (tay value) hai, aur kabhi `when`, conditions ki list.

Column na hona, `null` aur sirf spaces **khaali** hain. Baaki har cell siron ke spaces ke bina padho.

Condition inme se ek hai:

- `{"column": c, "is": [texts]}`: cell in texts mein se ek ke barabar hai, chhote ya bade letters mein. Khaali cell kabhi nahi.
- `{"column": c, "filled": true}` ya `false`: cell bhara hai, ya khaali hai.

Har field ke liye:

1. **Pehli** choice lo jiski **saari** conditions sahi hon. Bina `when` wo hamesha sahi hai.
2. Wo apni `value` deti hai, ya apne column ka cell.
3. Koi choice sahi na ho, ya liya hua cell khaali ho, to `default` lo. Baad ki choices **mat** aazmao.
4. `default` na ho to field chhod do. `0`, `""`, `false` ya `null` wala `default` bhi default hi hai.

**Ek dict return karo** jisme `record`, `defaulted` (jin fields ko default mila) aur `unfilled` (jo chhoot gaye) hon, dono lists mapping ke kram mein.
