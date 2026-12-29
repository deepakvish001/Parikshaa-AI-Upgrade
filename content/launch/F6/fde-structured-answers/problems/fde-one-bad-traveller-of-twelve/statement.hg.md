Baarah logon ke parivaar ne apne saare naam ek hi chat message mein travel desk ko bhej diye. Model ne usse travellers ki list banayi. Ek age `"five"` aa gayi, aur desk ke program ne poori list phenk di. Desk ko achhe travellers rakhne hain aur har galat wale par saaf note chahiye.

**`sort_travellers(items)` likho.** `items` model ki list hai. Achha item ek dict hai jisme `name`, `age` aur, chhote bachche ke liye, `with` hota hai: us adult ka naam jo use god mein lega. Do lists wala dict return karo, dono `items` ke kram mein:

- `good`: har achhe item ke liye `{"name": ..., "age": ...}`, naam saaf roop mein;
- `bad`: har doosre item ke liye `{"place": ..., "why": ...}`. `place` `items` mein uski jagah hai, aur pehla item `1` hai.

Naam ke **saaf roop** mein dono taraf space nahi hota aur words ke beech ek space hota hai. Do naam ek hi hain jab unke saaf roop ek hon, chhote ya bade aksharon mein.

Har item ke liye `why` inme se **pehla** hai jo baithe:

1. `not a traveller`: item dict nahi hai.
2. `name`: `name` nahi hai, string nahi hai, ya usme sirf spaces hain.
3. `age`: `age` nahi hai, ya `0` se `120` tak ka poora number nahi hai. `True` aur `5.0` poore number nahi hain.
4. `repeat`: rules 1 se 3 paas karne wale kisi pehle item ka naam **aur** age dono yahi hain.
5. `no adult`: age `2` se kam hai, aur `with` is list ke kisi adult ka naam nahi hai. Adult wo item hai jiski age `18` ya zyada hai aur jo rules 1 se 4 paas karta hai. Wo list mein **kahin bhi** ho sakta hai, bachche ke baad bhi.
