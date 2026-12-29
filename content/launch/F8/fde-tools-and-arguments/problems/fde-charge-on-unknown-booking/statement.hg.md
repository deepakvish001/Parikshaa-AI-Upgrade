Ek guest ne likha "Please put the dinner on my room". Model ne booking kabhi dekhi hi nahi thi. Usne `add_charge` ko `"booking_id": "BK-2043"` ke saath call kar diya, ek number jo sahi lagta tha. Wo booking hai to sahi, par kisi aur ki hai, aur dinner ke paise usne diye.

"Kya ye ID hai" wala check yahan kaam nahi aata. Sawaal ye hai: **model ko ye mila kahan se?** `unseen_ids(history, args)` likho. Ye har us argument ko dekhta hai jiska naam `_id` par khatam hota hai, aur har us ID ke liye ek dict return karta hai jo model ne dekha ho hi nahi sakta: `{"field": ..., "value": ..., "seen": [...]}`, kisi bhi kram mein.

`history` ab tak ki chat hai, dicts ki list:

- `{"from": "guest", "text": ...}`: guest ne kya likha.
- `{"from": "model", "text": ...}` ya `{"from": "model", "tool": ..., "args": {...}}`: model ne kya likha, ya kaunsa tool call kiya.
- `{"from": "tool", "ok": True or False, "data": ...}`: tool ka jawab. `data` mein dicts aur lists ek doosre ke andar kitni bhi gehrai tak ho sakti hain.

ID dekha hua hai agar inme se ek baat sach ho:

1. `ok` true wale kisi tool jawab mein, kisi bhi gehrai par, aisa dict hai jisme **wahi field name** hai aur theek yahi value. `guest_id` `booking_id` nahi hai, chahe text same ho.
2. Guest ne ise poore word ki tarah likha, kisi bhi capital letters mein. Word ka matlab hai `A` se `Z` aur `a` se `z` letters, digits aur `-` ka bina toota hua jhund, jitna lamba ho sake.

Model ne khud jo likha ya call kiya, usse kuch saabit nahi hota. `ok` false wale tool jawab se bhi kuch saabit nahi hota: wo aksar sirf wahi ID dohraata hai jo use mila nahi.

`"seen"` se model khud ko sudhaar sakta hai: wo saare alag alag texts jo achhe tool jawabon mein is field name ke neeche the, sorted.
