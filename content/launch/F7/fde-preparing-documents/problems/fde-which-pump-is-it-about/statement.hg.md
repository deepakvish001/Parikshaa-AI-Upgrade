Manual ke har paragraph ke saath un headings ki list do jinke neeche wo hai.

Ek pump company ki chat ne mechanic se kaha "Fill to the red line." Wo TR-40 ke gear oil ki baat thi. Mechanic TR-20 ke cooling water ki baat kar raha tha. Ye sirf vaakya ke upar ki headings se saaf hota hai.

**`with_path(name, lines)` likho.** `name` manual ka naam hai. `lines` upar se neeche tak manual hai, har line ek list `[level, text]`:

- `level` 1, 2, 3 … matlab **heading**; 1 sabse badi hai;
- `level` 0 matlab **paragraph**.

Nayi heading **har us khuli heading ko band karti hai jiska level number barabar ya bada ho**, aur phir khud khul jaati hai. Levels kood sakte hain: level 1 ki heading ke neeche level 3 ki aa sakti hai. Tab path mein bas level 2 ki koi nahi hoti.

**Har paragraph ke liye ek dict wali list return karo, kram se:** `path` aur `text`. `path` ek list hai: pehle `name`, phir khuli hui headings, sabse badi se sabse chhoti tak.
