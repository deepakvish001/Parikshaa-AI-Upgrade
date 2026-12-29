Ek hotel ke night manager ko chat helper ki banayi teen ajeeb bookings mili: ek 0 guests ki, ek `true` nights ki, aur ek jisme aisa `discount` tha jo kisi ne diya hi nahi. Arguments model ne bhare the aur booking tool ne unpar bharosa kar liya.

Ab har call pehle check hogi. **`check_arguments(schema, args)` likho.** Ye **saari** problems ki list return karta hai, har ek dict `{"field": ..., "problem": ...}`, kisi bhi kram mein. Koi problem nahi: khaali list.

`schema` ek dict hai, field ke naam se uske rule tak. Rule mein `"type"` hota hai (`"string"`, `"integer"` ya `"boolean"`) aur ye bhi ho sakte hain: `"required": True`, `"allowed"` (values ki list), `"min"` aur `"max"` (dono sire theek hain). `args` wo dict hai jo model ne bheja.

Ek field ki zyada se zyada ek problem hoti hai, inme se pehli jo lagu ho:

1. `unknown`: field `args` mein hai par schema mein nahi, value chahe jo ho.
2. `missing`: field required hai, aur wo `args` mein nahi hai ya `None` hai. Jo field required nahi, wo gayab ya `None` ho sakti hai: koi problem nahi.
3. `type`: value ka type doosra hai. `true` integer nahi hai, `2.0` integer nahi hai, aur `"2"` integer nahi hai.
4. `not_allowed`: rule mein `"allowed"` hai aur value usme nahi hai.
5. `too_small` ya `too_big`: value `"min"` se kam ya `"max"` se zyada hai.
