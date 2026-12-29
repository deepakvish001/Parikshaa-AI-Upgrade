Tumhari company ek metro ki ticket machines ka software banati hai. Har update se pehle metro office ki Meenal poochhti hai: "Hamare liye kya badlega?" Pichhli baar use sirf sabse naye version ki list mili, jabki uski machines teen version ek saath kood gayi thi. Naye paper size ki baat kisi ne nahi batayi, aur chaalis printer jam ho gaye.

**`letter(changes, runs, goes_to, parts)` likho.** Uski machines par version `runs` chal raha hai aur version `goes_to` aane wala hai. `parts` mein software ke wo hisse hain jo ye metro use karti hai. Har change ek dict hai:

- `id`, ek number; `in`, wo version jo ise laaya, jaise `"5.10.0"`;
- `part`, jaise `"coins"`, ya `"all"` jab baat sab par lagti ho;
- `kind`: `"act"` (use kuch karna hoga), `"new"` ya `"fixed"`;
- `text`, chitthi ki line;
- kabhi `"inside": true`: ye sirf hamari apni team ke liye hai;
- kabhi `undoes`: us purane change ki `id` jise ye wapas leta hai.

Chitthi mein wo changes aate hain jo `runs` ke **baad** aaye, `goes_to` tak, **use mila kar**, jinka part wo use karti hai (ya `"all"`), aur jo `inside` nahi hain. Version number dar number milaye jaate hain: `5.10.0`, `5.9.2` se naya hai.

Jab ek change aur use wapas lene wala change **dono** isi range mein hon, to dono chhod do, part chahe jo ho: use dono mein se kuch nahi dikhega. Agar wapas liya gaya change range ke bahar hai, to doosre ko kisi bhi change ki tarah maano.

Teen keys `act`, `new` aur `fixed` wala dict return karo, har ek mein texts ki list, purana version pehle aur phir chhoti `id` pehle.
