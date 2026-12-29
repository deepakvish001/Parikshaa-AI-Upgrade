Harpreet ki accounting firm apne clients ke bill unke ledger mein bhejti hai. Is hafte do shikayatein aayi. "Kisi kisi subah din ka pehla bill ledger mein hota hai, par uske andar kuch nahi hota." Aur: "Ek raat aapke program ne hazaaron baar sign in kiya, aur hamara account lock ho gaya."

**`send_bill(service, desk, bill)` theek karo.** Tuta hua version editor mein hai. Use ye milta hai:

- `bill.open()`: bill ko shuru se kholta hai aur ek reader lautata hai.
- `service.post(token, reader)`: ek bill bhejta hai. Ye reader ko ant tak padhta hai, phir `{"status": 201}` ya koi aur status deta hai. Service token ko sab kuch padhne ke baad hi dekhti hai.
- `desk.token()`: jo token abhi hamare paas hai. Ho sakta hai service use pehle hi band kar chuki ho.
- `desk.renew()`: phir se sign in karta hai. Naya token lautata hai, aur ab se `desk.token()` wahi deta hai. Agar client ne permission wapas le li ho, to `None` lautata hai, aur `desk.token()` purana hi deta rehta hai.

Ise ye karna hai:

- Jo token paas hai usse bill ek baar post karo.
- `401` ke baad **ek hi baar** phir sign in karo aur **poora** bill naye token se ek baar aur post karo. Doosra jawab aakhri hai, chahe wo phir `401` ho.
- Agar naya sign in `None` de, to dobara post mat karo. Result `401` hai.
- Baaki har status turant aakhri hai. `403` kehta hai "hum tumhe jaante hain, par tumhe ijaazat nahi": naye token se fayda nahi.
- Aakhri status return karo.

Aas paas ka program service ban jaata hai. Wo statuses print karta hai, ledger mein kya hai, aur tumne kitni baar post aur sign in kiya.
