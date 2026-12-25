Cricket club ka secretary har hafte squad sheet, ek nested object, save karta hai. Captain ko chhoti list chahiye ki pichhle hafte se kya badla.

**Function `changes(before, after)` likho.** Dono arguments plain objects hain. Wo strings ka array lautata hai, har badlav ke liye ek. Path matlab dots se judi keys.
- `- path` us key ke liye jo `before` mein hai aur `after` mein nahi;
- `~ path` us key ke liye jo dono mein hai par value alag hai;
- `+ path` us key ke liye jo `after` mein hai aur `before` mein nahi.

Agar key mein **dono taraf plain object** hai, to key report mat karo: dono objects compare karo aur andar ka badlav report karo. Baaki har case mein dono values poori compare hoti hain. Arrays barabar hain jab same values same order mein hon; arrays ke andar ke objects barabar hain jab keys aur values same hon, key order koi bhi ho.

**List ka order:** `before` ki keys par unke order mein chalo, aur ek key ke andar ke saare badlav agli key se pehle do. Uske baad nayi keys, `after` ke order mein.

Function ke aas paas ka program likha hua hai.
