Aaj ki sheet ke columns ko pichhli sahi sheet ke columns se milao.

Jewellery company ke ek karkhane ne bina bataye columns badal diye, aur ring ka size weight ki jagah dikha. Maalik ko har sheet load hone se **pehle** ek note chahiye.

**`compare_columns(before, now)` likho.** Dono columns ki list hain, sheet ke kram mein, har ek dict jisme `name` aur `type` hai. `before` pichhli sahi sheet hai, `now` aaj ki.

Pehle har naam saaf karo: chhote letters, siron par space nahi, kai spaces ki jagah ek. `" Net  Wt"` aur `"net wt"` ek hi column hai. Jawab mein saaf naam do.

**Ek dict return karo** jisme chaar lists hon:

- `new`: jo naam `now` mein hain par `before` mein nahi, aaj ke kram mein.
- `lost`: jo naam `before` mein hain par `now` mein nahi, purane kram mein.
- `changed`: `[name, old type, new type]`, dono mein maujood par alag type wale columns, purane kram mein.
- `twice`: jo naam `now` mein ek se zyada baar hain, har ek ek baar, pehli baar aane ke kram mein.

Sirf jagah badalna badlaav nahi hai. Type `empty` matlab heading bina values ke, isliye `empty` se ya usme badlaav mat batao. Koi naam `now` mein do baar ho to uska pehla column gina jaata hai.
