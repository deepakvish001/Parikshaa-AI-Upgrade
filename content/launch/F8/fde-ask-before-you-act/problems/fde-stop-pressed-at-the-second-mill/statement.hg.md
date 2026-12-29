Ek wholesale grocer ka agent Monday ke orders chaudah mills par daal raha tha. Doosri mill par owner ne galat quantity dekhi aur laal stop button dabaya. Agent ne poore chaudah kar diye: usne button ek hi baar dekha tha, shuru mein. Pehle wala version turant ruk gaya tha, par ek mill par cart khula chhod gaya, aur 300 bags kisi ke liye nahi, phir bhi locked rahe.

**`run_orders(yard, mills)` likho.** `mills` dicts ki list hai jisme `name` aur `lines` hain. Har mill ke liye, kram se: cart kholo, lines ek ek karke daalo, confirm karo. `yard` ke paas ek ghadi hai aur ye methods:

- `yard.stopped()` batata hai ki button dab chuka hai ya nahi. Isme time nahi lagta.
- `yard.open(name)` `{"ok": True}` lautata hai, ya `{"ok": False, "wait": s}` jab mill busy ho.
- `yard.add(name, line)` khule cart mein ek line daalta hai.
- `yard.confirm(name)` order bhejta hai. Ye `"confirmed"` lautata hai, ya `"timeout"`: tab order mill ke paas ho bhi sakta hai aur nahi bhi.
- `yard.look(name)` `"confirmed"` ya `"open"` lautata hai, yaani mill par sach kya hai. Ye sirf padhta hai aur time nahi leta.
- `yard.release(name)` khula cart wapas de deta hai. Isme time nahi lagta aur ye stop ke baad bhi allowed hai.
- `yard.sleep(s)` `s` second rukta hai, 1 se 5 tak; zyada mana hai.

Rules:

1. Button dabne ke baad **koi `open`, `add` ya `confirm` shuru nahi ho sakta**. Jo pehle se chal raha hai wo poora hota hai, aur uska jawab ginta hai.
2. Mill busy ho to `s` second ruko aur dobara kholo, ek mill ke liye zyada se zyada 3 baar `open`. Zyada se zyada 5 second ke tukdon mein sleep karo, aur stop ke baad koi tukda shuru mat karo. Teesra busy jawab is mill ko khatam kar deta hai.
3. `"timeout"` ke baad look karo. Order wahan hai to wo confirmed hai. Cart abhi khula hai to dobara confirm karo, ek mill ke liye zyada se zyada 3 baar `confirm`.
4. Jo cart khula hai aur confirm nahi hoga, stop ki wajah se ya teesre `confirm` ke baad, use release karo.

**Har** mill ke naam se us sach tak ek dict return karo jo ant mein hai: `"confirmed"`, `"released"`, `"busy"` (teesre busy jawab ke baad), ya `"not started"` jab stop cart khulne se pehle aa gaya.
