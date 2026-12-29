Har room ke wo kapde dhoondho jo laundry gaye aur wapas nahi aaye.

**`missing_clothes(events)` likho**, `events` `(kind, room, item)` ki list hai, kisi bhi order me. Line `G room item` matlab diya (kind `G`), `R room item` matlab wapas aaya (kind `R`).

Room ka item **gayab** hai agar jitne pieces diye utne wapas nahi aaye. Zyada wapas aaye pieces ignore hote hain.

Room se `(item, count)` pairs ki list tak ki **mapping return karo**, `count` gayab pieces. Bada count pehle; barabar count us order me jisme room ne **pehli baar diya**. Jis room ka kuch gayab nahi wo mapping me na ho.

Program rooms ko chhote number se bade tak print karta hai.
