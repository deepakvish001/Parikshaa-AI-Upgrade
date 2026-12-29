Courier ki API se pickup book karo, aur time budget ke andar badhte hue waits ke saath retry karo.

Shaam ko courier aksar busy hota hai, aur dukaandaar counter par khada hai.

**`book_pickup(client, budget, base, cap)` likho.** `client` tumhe diya gaya hai:

- `client.send()` ek call karta hai, jisme time lagta hai, aur dict lautata hai: `{"status": 201}`, aur kabhi `"retry_after"` bhi, yaani courier kitne second rukne ko kehta hai. `status` `0` matlab call time out ho gayi.
- `client.now()` shuru se ab tak ke seconds deta hai.
- `client.sleep(s)` `s` second rukta hai.

Rules:

1. Ek baar call karo. **Dobara sirf tab** try karo jab status `0`, `429`, `500`, `502`, `503` ya `504` ho. Baaki har status aakhri hai.
2. Try number `k + 1` se pehle (pehli retry mein `k = 1`) `retry_after` second ruko, agar pichhle jawab mein ho, chahe wo `cap` se zyada ho. Warna `base * 2 ** (k - 1)` second ruko, par `cap` se zyada kabhi nahi.
3. Wait `budget` ke **baad** khatam hota ho to bina ruke band karo. Jo wait theek `budget` par khatam ho, wo chalega.

**Aakhri status return karo.** Function ke aas paas ka program courier ban jaata hai, aur har wait bhi print karta hai.
