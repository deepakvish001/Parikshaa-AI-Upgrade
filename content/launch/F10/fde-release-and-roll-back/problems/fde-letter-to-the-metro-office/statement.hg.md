Un changes ki list banao jo customer ko ek version se naye version par jaane par milte hain.

Ek metro ki ticket machines teen version ek saath kood gayi, par office ko sirf sabse naye version ki list mili. Naye paper size ki baat kisi ne nahi batayi, aur chaalis printer jam ho gaye.

**`letter(changes, runs, goes_to, parts)` likho.** Machines par version `runs` hai aur `goes_to` aane wala hai. `parts` mein software ke wo hisse hain jo ye metro use karti hai. Har change ek dict hai:

- `id`, ek number; `in`, wo version jo ise laaya, jaise `"5.10.0"`;
- `part`, jaise `"coins"`, ya sabke liye `"all"`;
- `kind`: `"act"` (office ko kuch karna hoga), `"new"` ya `"fixed"`;
- `text`, chitthi ki line;
- kabhi `"inside": true`: sirf hamari apni team ke liye;
- kabhi `undoes`: us purane change ki `id` jise ye wapas leta hai.

Niyam:

1. Wo changes lo jo `runs` ke **baad** aaye, `goes_to` tak, **use mila kar**, jinka part metro use karti hai (ya `"all"`), aur jo `inside` nahi hain.
2. Version number dar number milao: `5.10.0`, `5.9.2` se naya hai.
3. Agar ek change aur use wapas lene wala **dono** isi range mein hon, to dono chhod do, part chahe jo ho, aur chahe unmein se ek `inside` ho. Wapas liya gaya change range ke bahar ho, to doosre ko kisi bhi change ki tarah maano.

**`act`, `new` aur `fixed` keys wala dict return karo**, har ek mein texts ki list, purana version pehle, phir chhoti `id` pehle.
