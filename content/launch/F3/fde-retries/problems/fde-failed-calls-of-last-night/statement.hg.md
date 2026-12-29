Ek mithai ki dukaan apne parcel courier se bhejti hai. Har subah Meena courier ki API ki kal raat fail hui calls ka log kholti hai aur sab par "Repeat" daba deti hai. Pichhle hafte isse gyarah pickup do baar book ho gaye, aur galat address wali calls pehle ki tarah phir fail hui.

**`sort_failures(calls)` likho.** Ek dict return karo jisme call `id` ki teen lists hon, har ek log ke kram mein:

- `"again"`: program khud call dohra sakta hai;
- `"check"`: pehle kisi insaan ko courier se poochna hai ki kaam hua ya nahi;
- `"fix"`: dohrane se kuch nahi badlega, kisi ko call theek karni hai.

Call mein `id`, `method`, aur ya to `error` ya `status` hota hai. `idem_key` bhi ho sakti hai: aisi key ke saath courier kaam ek hi baar karta hai, call chahe kitni baar aaye. Key gayab, `null` ya `""` ho sakti hai, aur teeno ka matlab hai ki key nahi hai.

1. **Pakka nahi hua**: `error` `"refused"` hai (connection hi nahi bana), ya `status` `408`, `429` ya `503` hai. Ise `again` mein daalo.
2. **Kisi ko pata nahi**: `error` `"timeout"` hai, ya `status` `500`, `502` ya `504` hai. Ise `again` mein tab daalo jab do baar karne se nuksaan na ho: method `GET`, `PUT` ya `DELETE` ho, ya call mein key ho. Warna `check` mein daalo.
3. **Baaki har status**: `fix` mein daalo.
