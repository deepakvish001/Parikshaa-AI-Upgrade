**`check_arguments(schema, args)` likho: model jo arguments tool ko bhejta hai, unme saari problems dhoondho.**

Hotel ke chat helper ne ajeeb bookings banayi: ek 0 guests ki, ek `true` nights ki, ek aise `discount` ke saath jo kisi ne diya hi nahi.

- `schema` ek dict hai, field ke naam se uske rule tak. Rule mein `"type"` hota hai (`"string"`, `"integer"` ya `"boolean"`) aur ye bhi ho sakte hain: `"required": True`, `"allowed"` (values ki list), `"min"` aur `"max"` (dono sire theek hain).
- `args` wo dict hai jo model ne bheja.

Ek field ki zyada se zyada ek problem hoti hai, inme se pehli jo lagu ho:

1. `unknown`: field `args` mein hai par schema mein nahi, value chahe jo ho.
2. `missing`: field required hai, aur wo `args` mein nahi hai ya `None` hai. Jo field required nahi, wo gayab ya `None` ho sakti hai: koi problem nahi.
3. `type`: value ka type doosra hai. `true`, `2.0` aur `"2"` integer nahi hain.
4. `not_allowed`: rule mein `"allowed"` hai aur value usme nahi hai.
5. `too_small` ya `too_big`: value `"min"` se kam ya `"max"` se zyada hai.

**Saari problems ki list return karo, har ek dict `{"field": ..., "problem": ...}`, kisi bhi kram mein.** Koi problem nahi: khaali list.
