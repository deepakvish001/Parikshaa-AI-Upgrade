Ek pump company ki chat ko vaakya "Fill to the red line." mila, aur usne mechanic se yahi karne ko kaha. Wo vaakya TR-40 ke gear oil ke baare mein tha. Mechanic ke paas TR-20 tha aur wo cooling water ki baat kar raha tha. Chhape hue manual mein vaakya ke upar ki headings se ye saaf hota hai. Chat ke paas sirf vaakya tha.

Isliye har paragraph ke saath wo headings honi chahiye jinke neeche wo hai.

**`with_path(name, lines)` likho.** `name` manual ka naam hai. `lines` upar se neeche tak poora manual hai, har line ek list `[level, text]`:

- `level` 1, 2, 3 … matlab **heading**; 1 sabse badi hai;
- `level` 0 matlab **paragraph**.

Har paragraph ke liye ek entry wali list lautao, kram se: ek dict jisme `path` aur `text` hain. `path` ek list hai: pehle `name`, phir is jagah par khuli hui headings, sabse badi se sabse chhoti tak.

Nayi heading **har us khuli heading ko band karti hai jiska level barabar ho ya jiska level number bada ho**, aur phir khud khul jaati hai. Manual likhne wale kood jaate hain: level 3 ki heading seedhe level 1 ke neeche aa sakti hai. Tab path mein bas level 2 ki heading nahi hoti.
