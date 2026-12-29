**`unseen_ids(history, args)` likho: tool call ke wo IDs dhoondho jo model ne chat mein dekhe ho hi nahi sakte.**

Hotel ke ek guest ne dinner apne room par likhne ko kaha. Model ne `add_charge` ko `"booking_id": "BK-2043"` ke saath call kiya, ek number jo usne khud bana liya tha. Wo booking thi, aur paise kisi ajnabi ne diye.

`args` ke har us argument ko dekho jiska naam `_id` par khatam hota hai. `history` ab tak ki chat hai, dicts ki list:

- `{"from": "guest", "text": ...}`: guest ne kya likha.
- `{"from": "model", "text": ...}` ya `{"from": "model", "tool": ..., "args": {...}}`: model ne kya likha, ya kaunsa tool call kiya.
- `{"from": "tool", "ok": True or False, "data": ...}`: tool ka jawab. `data` mein dicts aur lists ek doosre ke andar kitni bhi gehrai tak ho sakti hain.

ID dekha hua hai agar inme se ek baat sach ho:

1. `ok` true wale kisi tool jawab mein, kisi bhi gehrai par, aisa dict hai jisme **wahi field name** hai aur theek yahi value. `guest_id` `booking_id` nahi hai, chahe text same ho.
2. Guest ne ise poore word ki tarah likha, kisi bhi capital letters mein. Word matlab `A` se `Z` aur `a` se `z` letters, digits aur `-` ka bina toota hua jhund, jitna lamba ho sake.

Model ne jo likha ya call kiya, usse kuch saabit nahi hota. `ok` false wale tool jawab se bhi nahi.

**Kisi bhi kram mein ek list return karo, har andekhe ID ke liye ek dict: `{"field": ..., "value": ..., "seen": [...]}`.** `"seen"` mein wo saare alag alag texts hain jo `ok` true wale tool jawabon mein is field name ke neeche the, sorted.
