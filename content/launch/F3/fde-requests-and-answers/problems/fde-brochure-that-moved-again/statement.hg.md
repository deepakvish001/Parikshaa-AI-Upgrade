Portal par har flat ke saath builder ke brochure ka link hai. Builder ne files teen baar idhar udhar ki hain aur har purane address par "wahan jao" chhod diya hai. Ek brochure ab portal ko gol gol ghumata hai, aur files kiraye ke server par hain, jise portal ki key nahi dikhni chahiye.

**`fetch(client, url, key, limit)` likho.** `client.get(url, key)` ek call karta hai aur dict lautata hai, jismein `status` hai aur shayad `location`. Key na bhejni ho to uski jagah `None` do.

Pehle `url` ko call karo. Jab tak status `301`, `302`, `303`, `307` ya `308` hai, `location` dekho aur ye niyam kram se lagao:

1. `location` nahi hai ya khaali hai: `lost` ke saath ruko.
2. Agla address nikalo. `location` poora address ho sakta hai ya relative, jaise `/files/a.pdf`, `b.pdf`, `../b.pdf` ya `//files.example/a.pdf`; wo us address ke hisaab se hai jise tumne **sabse baad** mein call kiya. `urljoin` pehle se import hai.
3. Theek yahi address tum pehle call kar chuke ho: `loop` ke saath ruko.
4. Tum `limit` redirects pehle hi follow kar chuke ho: `too many` ke saath ruko.
5. Warna agla address call karo.

Baaki har status par safar `done` ke saath khatam hota hai, `404` ya `304` par bhi.

**Key.** Use sirf us address ko bhejo jiska scheme **aur** host (port ke saath) pehle `url` jaisa hai. Baaki sab ko `None` milta hai. Safar pehle host par wapas aaye to use key phir milti hai.

Ek dict return karo: `result`, upar ke chaar shabdon mein se ek; `status`, aakhri status; aur `url`, aakhri call kiya hua address.
