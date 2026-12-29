Saath gaon ke centres har mahine wahi table dairy cooperative ko bhejte hain, aur har ek ne header apni tarah type kiya hai: `Member No.`, `MEMBER_NO`, `code`, kisi bhi kram mein. Office apne har field ke liye un naamon ki list rakhta hai jo usne dekhe hain. Table fit na ho to use insaan ko dekhna hai. Galat andaaze se paisa galat member ko chala jaayega.

**`read_table(names, header, rows)` likho.**

- `names` hamare field se un naamon ki list ka dict hai jo log uske liye likhte hain. Hamare field ka apna naam bhi hamesha chalta hai, chahe wo list mein na ho.
- `header` header ke cells ki list hai, `rows` rows ki list, har row mein utne hi cells jitne header mein.

Milane se pehle naam ko **saaf** karo, dono taraf: chhote letters; jo letter ya digit nahi hai wo space ban jaata hai; kai spaces ek ho jaate hain; kinaaron par koi nahi. To `Member_No.` aur ` MEMBER  NO` dono `member no` hain. Uske baad do naam tabhi milte hain jab wo **barabar** hon: `fat kg` `fat` nahi hai.

Chaar lists wala dict return karo:

- `missing`: hamare wo fields jinse koi column nahi milta.
- `twice`: hamare wo fields jinse do ya zyada columns milte hain.
- `unknown`: header ke wo cells jo kisi field se nahi milte, theek jaise type hue the, baayein se daayein. Saaf karne ke baad jis cell mein kuch na bache use chhod do.
- `rows`: har row ka ek dict, hamare field se uske cell tak, baaki columns ke bina. `missing` ya `twice` khaali na ho to `rows` khaali hai: koi andaaza nahi lagata.

`missing` aur `twice` ke andar ka kram maayne nahi rakhta.
