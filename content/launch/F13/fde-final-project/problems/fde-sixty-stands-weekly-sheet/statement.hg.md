Ek company sheher ke 60 stands par cycles kiraye par deti hai, aur har stand ko sheher se permit chahiye. Meenal ka office stands ko ek purane program mein rakhta hai. Usmein se bas ek weekly sheet nikalti hai, text ke roop mein. Ye **7 mein se step 1** hai: aage ke steps wahi use karenge jo tum yahan padhoge.

**`read_export(text)` likho.** Sheet aise likhi hai:

- Cells `;` se alag hote hain. Jo cell `"` se shuru ho wo agle akele `"` par khatam hota hai; uske andar `;` aur line break cell ka hissa hain aur `""` ka matlab ek `"` hai. Har cell mein lagataar spaces aur line breaks ek space gine jaate hain, aur kinaaron par koi space nahi.
- Title row wo hai jismein ek cell `Stand` aur ek cell `Cycles` ho, chhote ya bade letters mein. Pehli title row se pehle ki rows data nahi hain. Ye row neeche dobara bhi aa sakti hai.
- Columns `Stand`, `Place`, `Permit`, `Valid till` aur `Cycles` kisi bhi kram mein ho sakte hain, beech mein doosre bhi. Row jaldi khatam ho sakti hai: uske baaki cells khaali hain.
- Khaali rows chhodo, aur wo rows bhi jinka `Stand` cell chhote ya bade letters mein `total` se shuru hota hai.

Sahi row mein kya hota hai:

- `stand`: 1 se 3 digits, akele ya `S`, `S-` ya `S ` ke baad (`s` bhi). `7`, `s 07` aur `S-007` sab `"S-007"` hain.
- `permit`: chhote ya bade letters mein `CP`, phir shayad `-` ya ek space, phir 3 digits: `"CP-114"`. Khaali cell ya `-` matlab permit nahi hai: tab `permit` aur `valid_till` dono `None` hain, `Valid till` kuch bhi kahe.
- `valid_till`: permit ho to ek asli din, kram day, month, year, beech mein `/` ya `-`: `31/03/2027` ya `31-3-2027` ka matlab `"2027-03-31"`. Year 4 digits ka hai.
- `cycles`: 1 se 3 digits, number ke roop mein.

`{"stands": ..., "bad": ...}` return karo. `stands` stand se `{"place", "permit", "valid_till", "cycles"}` tak jaata hai; ek stand ki kai sahi rows hon to sabse neeche wali maani jaati hai. `bad` mein har galat row ke liye `{"row", "stand", "why"}` hai: sheet mein uska number, uska stand (na padha jaaye to `None`), aur kya galat hai uski list, `"stand"`, `"permit"`, `"valid_till"`, `"cycles"` mein se. Rows 1 se gini jaati hain, title rows aur khaali rows ke saath; line break wala cell nayi row shuru nahi karta.
