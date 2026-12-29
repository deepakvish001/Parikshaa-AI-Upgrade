**`StockStore` aur `StockEditor` classes likho**, taaki ek hi item badalne wale do log bina jaane ek doosre ka kaam kabhi na mitayein.

Diya hua hai: `Snapshot` jisme `name`, `amount` aur `version` hain aur jo banne ke baad kabhi nahi badalta, aur do interfaces, `Store` aur `Step`.

`StockStore()` ek `Store` hai:

- `add(name, amount)` naya item version 1 ke saath rakhta hai aur true deta hai. Jaana hua naam: false, kuch nahi badalta.
- `read(name)` item ka abhi ka snapshot deta hai, ya kuch nahi jab naam anjaan ho.
- `write(snapshot, amount)` snapshot ke version ko item ke abhi ke version se milata hai. **Barabar**: item ko naya `amount` milta hai, version 1 badhta hai, true. **Barabar nahi**, ya anjaan naam: false, kuch nahi badalta. Wahi amount likhna bhi write hai: version badhta hai.

`StockEditor(store, tries)` kisi bhi `Store` mein items badalta hai, us mein bhi jo tumhara nahi. `Step` ka ek method hai, `next(amount)`: naya amount, ya `-1` jab step mumkin na ho.

- `change(name, step)` ek try karta hai: item ko ek baar `read` karo, step se naya amount ek baar poocho, ek baar `write` karo. Write false de to koi aur tez tha: **shuru se ek aur try karo**, naye read ke saath aur step se phir poochkar. Zyada se zyada `tries` tries hoti hain aur ek shabd return hota hai:
  - `done`: ek write ne true diya.
  - `missing`: read ko kuch nahi mila.
  - `refused`: step ne `-1` diya; kuch nahi likha jaata.
  - `conflict`: aakhri try bhi nakaam rahi.

Program ka apna store tumhare editor aur tumhare store ke beech baitha hai. Wo calls ginta hai aur kabhi kabhi tumse theek pehle kisi aur ko likhne deta hai.

"Kuch nahi" Python mein `None`, Java aur JavaScript mein `null`, C++ mein khaali `optional<Snapshot>` hai.
