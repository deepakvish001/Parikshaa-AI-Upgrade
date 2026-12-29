Brochure ke link se file tak redirects follow karo, aur hamari key sirf pehle host ko bhejo.

Builder ne files ki jagah teen baar badli hai, aur ek brochure ab portal ko gol gol ghumata hai. Files kiraye ke server par hain, jise portal ki key nahi dikhni chahiye.

**`fetch(client, url, key, limit)` likho.** `client.get(url, key)` ek call karta hai aur dict lautata hai, jismein `status` hai aur shayad `location`. Key na bhejni ho to uski jagah `None` do.

Pehle `url` ko call karo. Jab tak status `301`, `302`, `303`, `307` ya `308` hai, ye niyam kram se lagao:

1. `location` nahi hai ya khaali hai: `lost` ke saath ruko.
2. Agla address nikalo. `location` poora address hai ya relative: `/files/a.pdf`, `b.pdf`, `../b.pdf` ya `//files.example/a.pdf`. Wo us address ke hisaab se hai jise tumne **sabse baad** mein call kiya. `urljoin` pehle se import hai.
3. Theek yahi address tum pehle call kar chuke ho: `loop` ke saath ruko.
4. Tum `limit` redirects pehle hi follow kar chuke ho: `too many` ke saath ruko.
5. Warna agla address call karo.

Baaki har status, `404` ya `304` bhi, `done` ke saath khatam hota hai.

**Key** sirf us address ko jaati hai jiska scheme **aur** host (port ke saath) pehle `url` jaisa hai, safar wahan wapas aaye tab bhi. Baaki sab ko `None` milta hai.

Ek dict **return karo**: `result` (chaar shabdon mein se ek), `status` (aakhri status) aur `url` (aakhri call kiya hua address).
