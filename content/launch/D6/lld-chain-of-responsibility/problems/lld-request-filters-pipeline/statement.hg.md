**`Pipeline`, `Guard`, `Rename` aur `Memory` classes likho**, taaki request us desk tak pahunchne se pehle filters se guzre jo uska jawab deta hai.

`Request` diya hua hai, jiske fields `user` aur `path` hain, aur do interfaces bhi:

- `Handler`: `handle(request)` jawab return karta hai, ek string.
- `Filter`: `apply(request, next)` jawab return karta hai. `next` ek `Handler` hai jo aage ke poore raaste ki jagah khada hai. Filter uske bina jawab de sakta hai, use doosri request de sakta hai, ya use ek se zyada baar call kar sakta hai.

`Pipeline(end)` ek `Handler` hai:

- `use(filter)` pehle se lage filters ke peeche ek filter jodta hai.
- `handle(request)` request ko filters se usi kram mein bhejta hai jisme wo jode gaye, aur phir `end` ko. **`next` ki har call us jagah ke peeche ke saare filters phir se chalati hai.**

Filters:

- `Guard(start)`: jab `user` `guest` ho aur `path` `start` se shuru ho, jawab `401` hai. Warna request aage jaati hai.
- `Rename(from, to)`: jab `path` theek `from` ho, to usi user aur path `to` wali **nayi** request aage jaati hai. Warna wahi request aage jaati hai. Jo request aayi thi wo kabhi nahi badalni chahiye.
- `Memory()`: `200` se shuru hone wale jawab yaad rakhta hai, har ek aayi hui request ke user aur path ke liye. Jawab yaad ho to `next` ko call kiye bina wahi return karta hai. Baaki jawab yaad nahi rakhta. Har `Memory` ka apna store hai.

Ek filter object kai pipelines mein ho sakta hai, aur ek hi mein do baar bhi. Ek pipeline doosri ka `end` ho sakti hai. Program ka apna ek filter hai, `Retry`: jawab `503` se shuru ho to wo `next` ko ek baar aur call karta hai.
