Us function ko theek karo jo client ke ledger mein ek bill bhejta hai aur token mana hone par phir se sign in karta hai.

Ek accounting firm ko do shikayatein mili. "Kisi kisi subah din ka pehla bill ledger mein hota hai, par uske andar kuch nahi hota." Aur: "Ek raat aapke program ne hazaaron baar sign in kiya, aur hamara account lock ho gaya."

**`send_bill(service, desk, bill)` theek karo.** Tuta hua version editor mein hai. Use ye milta hai:

- `bill.open()`: bill ko shuru se kholta hai aur ek reader lautata hai.
- `service.post(token, reader)`: ek bill bhejta hai. Ye reader ko ant tak padhta hai, phir `{"status": 201}` ya koi aur status deta hai. Token ko sab kuch padhne ke baad hi dekhta hai.
- `desk.token()`: jo token abhi hamare paas hai. Ho sakta hai service use pehle hi band kar chuki ho.
- `desk.renew()`: phir se sign in karta hai aur naya token lautata hai, jo ab se `desk.token()` deta hai. Agar client ne permission wapas le li ho, to `None` lautata hai, aur `desk.token()` purana hi deta rehta hai.

Niyam:

1. Jo token paas hai usse bill ek baar post karo.
2. `401` ke baad **ek hi baar** phir sign in karo aur **poora** bill naye token se ek baar aur post karo. Doosra jawab aakhri hai, chahe wo phir `401` ho.
3. Naya sign in `None` de, to dobara post mat karo. Result `401` hai.
4. Baaki har status turant aakhri hai, `403` bhi: wahan naye token se fayda nahi.

**Aakhri status return karo.**
