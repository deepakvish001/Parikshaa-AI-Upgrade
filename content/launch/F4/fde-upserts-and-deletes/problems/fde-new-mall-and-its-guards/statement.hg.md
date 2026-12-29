**`load(db, save, delete)` likho**: ek batch ka jitna ho sake utna save aur delete karo, bina ek bhi refusal ke, aur un ids ko return karo jinhe **rokna** pada.

Ek security agency ke export mein naye mall ki rows type karne ke kram mein hain. Pehli row aisi site ki shift thi jo abhi thi hi nahi. Database ne mana kar diya, aur **ek bhi refusal poora load phenk deta hai**.

Har row mein `table` hai aur ek `id` jo saari tables mein ek hi baar hai. Kuch fields mein parent row ka `id` hota hai, jo database mein pehle honi chahiye:

- `client`: kuch nahi;
- `site`: `client`;
- `worker`: `boss`, jo khud bhi worker hai, ya `null`;
- `shift`: `site`, aur `worker` ya `null`.

Diya hua `parents(row)` ye ids deta hai, `null` ke bina.

`save` rows ki list hai (nayi, ya purani ke naye version), `delete` ids ki list. `db` mein ye hai:

- `db.has(id)`: kya ye row wahan hai?
- `db.save(row)`: row ko purane version ki jagah daalta hai. Koi parent wahan na ho to refuse.
- `db.delete(id)`: row wahan na ho, ya koi row ab bhi use point kare, to refuse.
- `db.children(id)`: un rows ke ids jo abhi `id` ko point karti hain.

Inhe roko:

1. `save` ki row, jab koi parent database mein nahi hai aur is batch se bhi nahi aa sakta: wo `save` mein nahi, ya khud ruka hai, ya rows gol ghere mein ek doosre ka intezaar karti hain. Purana version waisa hi rehta hai.
2. `delete` ka id, jab baaki saare mumkin saves aur deletes ke baad bhi koi row use point kare. Jo id database mein nahi hai wo pehle se gaya hua hai: kuch mat karo, aur use roko bhi mat.

**Ruke hue ids ki list return karo**, kram koi bhi.
