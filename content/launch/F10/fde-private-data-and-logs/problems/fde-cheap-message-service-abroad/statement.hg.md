Ek pathology lab report ke messages, bill aur reminder bahar ki services se bhejti hai. Ek nayi service bahut sasti hai. Salesman kehta hai, "Iske servers India mein hain." Lab ka vakeel lamba sawaal poochhta hai: backups kahan hain, aur support staff data kahan se dekhta hai?

**`pick_service(fields, services, kinds, allowed, home)` likho.** Ye ek tarah ke message ke liye service chunta hai.

- `fields`: message mein jo fields hain unke naam.
- `kinds`: vakeel ne jo fields chhaante hain unki kism, jaise `{"name": "person", "hb": "health", "centre": "open"}`.
- `allowed`: har kism ke liye wo desh jahan wo reh sakti hai. `["*"]` matlab kahin bhi.
- Jo field **`kinds` mein nahi hai** wo sirf `home` mein reh sakta hai, jab tak vakeel use dekh na le.

Har service ka ek `name`, ek `price`, aur deshon ki teen lists hain: `stores`, `backups` aur `support`. Khaali list matlab aisi koi jagah nahi. List **gaayab** hone ka matlab hai ki service ne jawab nahi diya: wo jagah `"?"` hai, jo sirf wahan allowed hai jahan `*` hai.

Service tab theek hai jab uski teeno lists ki **har** jagah **har** field ke liye allowed ho. Ek dict return karo:

- `service`: theek services mein sabse kam `price` wali ka naam; price barabar ho to jo list mein pehle aati hai; koi theek na ho to `None`.
- `why_not`: har us service ke liye jo theek nahi hai, uska naam aur wo jagahein jo allowed nahi hain, sorted aur bina dohraaye.
