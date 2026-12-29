Kal raat fail hui courier calls ko chhaanto: har ek ke saath kya karna hai.

Mithai ki dukaan ke clerk ne sab par "Repeat" dabaya. Gyarah pickup do baar book hue, aur galat address wali calls phir fail hui.

**`sort_failures(calls)` likho.** Call mein `id`, `method`, aur `error` ya `status` hota hai. `idem_key` bhi ho sakti hai: uske saath courier kaam ek hi baar karta hai, call chahe kitni baar aaye. Key gayab, `null` ya `""` ho to key nahi hai.

1. **Pakka nahi hua**: `error` `"refused"` (connection nahi bana), ya `status` `408`, `429` ya `503`. Ye `again` mein jaati hai.
2. **Kisi ko pata nahi**: `error` `"timeout"`, ya `status` `500`, `502` ya `504`. Method `GET`, `PUT` ya `DELETE` ho, ya key ho, to `again` mein. Warna `check` mein.
3. **Baaki har status** `fix` mein.

**Dict return karo jisme call `id` ki teen lists hon**, har ek log ke kram mein:

- `"again"`: program call dohra sakta hai;
- `"check"`: pehle koi insaan courier se pooche;
- `"fix"`: kisi ko call theek karni hai.
