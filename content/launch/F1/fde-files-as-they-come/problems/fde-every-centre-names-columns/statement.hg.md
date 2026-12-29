Table ke header cells ko hamare apne field naamon se milao, aur rows unhi naamon ke saath return karo.

Milk centres dairy cooperative ko wahi table alag headers ke saath bhejte hain: `Member No.`, `MEMBER_NO`, `code`, kisi bhi kram mein. Galat andaaze se paisa galat member ko jaayega.

**`read_table(names, header, rows)` likho.** `names` hamare har field se un naamon ki list ka dict hai jo log uske liye likhte hain; field ka apna naam bhi hamesha chalta hai. `header` header cells ki list hai. `rows` rows ki list hai, har ek header jitni lambi.

Milane se pehle dono naam **saaf** karo: chhote letters; jo letter ya digit nahi hai wo space ban jaata hai; kai spaces ek ho jaate hain; kinaaron par koi nahi. `Member_No.` aur ` MEMBER  NO` dono `member no` hain. Phir do naam tabhi milte hain jab **barabar** hon: `fat kg` `fat` nahi hai.

**Chaar lists wala dict return karo:**

- `missing`: hamare wo fields jinse koi column nahi milta, kisi bhi kram mein.
- `twice`: hamare wo fields jinse do ya zyada columns milte hain, kisi bhi kram mein.
- `unknown`: header ke wo cells jo kisi field se nahi milte, theek jaise type hue, baayein se daayein. Saaf karne par jisme kuch na bache use chhod do.
- `rows`: har row ka ek dict, hamare field se uske cell tak, baaki columns ke bina. `missing` ya `twice` khaali na ho to ye khaali hai.
