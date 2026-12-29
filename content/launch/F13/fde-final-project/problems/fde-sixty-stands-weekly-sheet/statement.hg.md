Text me di gayi weekly sheet se saaf stand records banao, aur galat rows ki list do. **`read_export(text)` likho.**

Ye **7 me se step 1** hai. Ek company 60 stands par cycles kiraye par deti hai, har stand ka sheher se permit hai. Meenal ke purane program se bas yahi sheet nikalti hai, aur aage ke steps isi result se chalenge.

**Sheet kaise likhi hai**

1. Cells `;` se alag hote hain. Jo cell `"` se shuru ho wo agle akele `"` par khatam hota hai; uske andar `;` aur line break cell ka hissa hain aur `""` ka matlab ek `"` hai.
2. Cell me lagataar spaces aur line breaks ek space gine jaate hain, kinaaron par koi nahi.
3. Title row me ek cell `Stand` aur ek cell `Cycles` hota hai, chhote ya bade letters me. Pehli title row se pehle ki rows data nahi hain. Ye neeche dobara aa sakti hai.
4. Columns `Stand`, `Place`, `Permit`, `Valid till` aur `Cycles` kisi bhi kram me ho sakte hain, beech me doosre bhi. Row jaldi khatam ho sakti hai: uske baaki cells khaali hain.
5. Khaali rows chhodo, aur wo rows bhi jinka `Stand` cell chhote ya bade letters me `total` se shuru hota hai.

**Sahi row me kya hota hai**

- `stand`: 1 se 3 digits, akele ya `S`, `S-` ya `S ` ke baad (`s` bhi). `7`, `s 07` aur `S-007` sab `"S-007"` hain.
- `permit`: chhote ya bade letters me `CP`, phir shayad `-` ya ek space, phir 3 digits: `"CP-114"`. Khaali cell ya `-` matlab permit nahi hai: tab `permit` aur `valid_till` dono `None` hain, `Valid till` kuch bhi kahe.
- `valid_till`: permit ho to ek asli din, kram day, month, year, beech me `/` ya `-`: `31/03/2027` ya `31-3-2027` ka matlab `"2027-03-31"`. Year 4 digits ka hai.
- `cycles`: 1 se 3 digits, number bankar.

`{"stands": ..., "bad": ...}` **return karo**

- `stands` stand se `{"place", "permit", "valid_till", "cycles"}` tak jaata hai. Ek stand ki kai sahi rows me se sabse neeche wali maani jaati hai.
- `bad` me har galat row ke liye `{"row", "stand", "why"}` hai: sheet me uska number, uska stand (na padha jaaye to `None`), aur kya galat hai uski list, `"stand"`, `"permit"`, `"valid_till"`, `"cycles"` me se.
- Rows 1 se gini jaati hain, title aur khaali rows bhi. Cell ke andar ka line break nayi row nahi banata.
