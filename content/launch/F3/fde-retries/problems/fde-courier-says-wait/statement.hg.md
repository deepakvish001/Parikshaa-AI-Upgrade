Ek customer ki dukaan courier ki API se pickup book karti hai. Shaam ko courier aksar busy hota hai. Tumhare code ko sabr rakhna hai, par dukaandaar counter par khada hai, isliye hamesha ke liye nahi.

**`book_pickup(client, budget, base, cap)` likho.** `client` tumhe diya gaya hai:

- `client.send()` ek call karta hai aur dict lautata hai: `{"status": 201}`, aur kabhi `"retry_after"` bhi, yaani courier kitne second rukne ko kehta hai. `status` ka `0` hona matlab call time out ho gayi. Call mein time lagta hai.
- `client.now()` shuru se ab tak ke seconds deta hai.
- `client.sleep(s)` `s` second rukta hai.

Ek baar call karo. **Dobara sirf tab** try karo jab status `0`, `429`, `500`, `502`, `503` ya `504` ho; baaki har status aakhri hai. Try number `k + 1` se pehle (pehli retry mein `k = 1`) itna ruko:

- `retry_after` second, jab pichhle jawab mein ho, chahe wo `cap` se zyada ho;
- warna `base * 2 ** (k - 1)` second, par `cap` se zyada kabhi nahi.

Agar wait `budget` ke **baad** khatam hoga, to mat ruko: wahin band karo. Jo wait theek `budget` par khatam ho, wo chalega. Aakhri status return karo.

Function ke aas paas ka program courier ban jaata hai, aur tumhara return kiya hua status aur har wait print karta hai.
