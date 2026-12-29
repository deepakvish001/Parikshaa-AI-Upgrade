Ek security agency ko naya mall mila. Ek hi shaam mein uske office ne client, do sites, chalis guards unke supervisors ke saath, aur saari shifts type kar di. Export ye rows type karne ke kram mein deta hai. Pehli row aisi site ki shift thi jo abhi thi hi nahi, hamare database ne mana kar diya, aur **ek bhi refusal poora load phenk deta hai**.

Rows chaar tarah ki hain. Har ek mein `table` hai aur ek `id` jo kisi bhi table ki kisi aur row ka nahi hai. Kuch fields mein doosri row ka `id` hota hai, jo database mein pehle honi chahiye:

- `client`: kuch nahi;
- `site`: `client`;
- `worker`: `boss`, yaani supervisor, jo khud bhi worker hai, ya `null`;
- `shift`: `site`, aur `worker` ya `null`.

Diya hua `parents(row)` ye ids list mein deta hai, `null` ke bina. **`load(db, save, delete)` likho.** `save` rows ki list hai (nayi, ya jo hamare paas hain unke naye version), `delete` ids ki list hai. `db` mein ye hai:

- `db.has(id)`: kya ye row database mein hai?
- `db.save(row)`: row ko daalta hai, purane version ki jagah. Uska koi parent wahan na ho to refuse.
- `db.delete(id)`: row wahan na ho, ya koi row ab bhi use point karti ho, to refuse.
- `db.children(id)`: un sab rows ke ids jo abhi `id` ko point karti hain.

Bina ek bhi refusal ke jitna ho sakta hai utna karo, aur un ids ki list return karo jinhe **rokna** pada, kram koi bhi:

- `save` ki row tab rukti hai jab uska koi parent database mein nahi hai aur is batch se bhi nahi aa sakta: wo `save` mein nahi hai, ya khud ruka hai, ya rows gol ghere mein ek doosre ka intezaar kar rahi hain. Purana version ho to wo tab waisa hi rehta hai;
- `delete` ka id tab rukta hai jab, jo save ho sakta hai aur baaki jo delete ho sakta hai us sab ke baad bhi, koi row use point karti hai. Jo id database mein hai hi nahi wo pehle se gaya hua hai: kuch mat karo, aur use roko bhi mat.
