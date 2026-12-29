Sabse sasti message service chuno jo har field ko sirf unhi deshon mein rakhe jahan wo reh sakta hai.

Ek pathology lab report ke messages bahar ki services se bhejti hai. Uska vakeel poochhta hai ki data aur backups kahan hain, aur support staff unhe kahan se dekhta hai.

**`pick_service(fields, services, kinds, allowed, home)` likho.**

- `fields`: message ke fields ke naam.
- `kinds`: chhaante hue har field ki kism, jaise `{"name": "person", "hb": "health", "centre": "open"}`.
- `allowed`: har kism ke liye wo desh jahan wo reh sakti hai. `["*"]` matlab kahin bhi.
- `home`: jo field **`kinds` mein nahi hai** uske liye sirf yahi desh.
- `services`: har ek mein `name`, `price`, aur deshon ki teen lists: `stores`, `backups`, `support`.

Khaali list matlab aisi koi jagah nahi. List **gaayab** ho to service ne jawab nahi diya: wo jagah `"?"` hai, jo sirf wahan allowed hai jahan `*` hai.

Service theek hai jab uski teeno lists ki **har** jagah **har** field ke liye allowed ho. **Ek dict return karo:**

- `service`: theek services mein sabse kam `price` wali ka naam; price barabar ho to list mein pehli; koi theek na ho to `None`.
- `why_not`: jo service theek nahi, uska naam aur jo jagahein allowed nahi, sorted, bina dohraaye.
