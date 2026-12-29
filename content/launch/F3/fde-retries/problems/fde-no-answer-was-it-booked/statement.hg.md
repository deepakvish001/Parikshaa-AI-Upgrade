Pahaadon ke ek chhote courier ki API purani hai, bina idempotency keys ke. Ek chai ki dukaan ki call time out ho gayi, program ne dobara book kar diya, aur subah ek parcel ke liye do rider aa gaye. Pehli booking ho chuki thi; sirf jawab kho gaya tha. Courier kehta hai: "Tum apne reference se booking dhoondh sakte ho. Par nayi booking hamari list mein dikhne mein kuch second lag sakte hain."

**`book_once(client, ref, lag, tries)` likho.** `client` tumhe diya gaya hai:

- `client.book(ref)` tumhare reference par pickup book karta hai aur `{"status": 201, "booking": "B-1"}` ya sirf `status` lautata hai. Ek hi reference do baar book karo to courier ko pata **nahi** chalta.
- `client.find(ref)` `{"status": 200, "bookings": [{"booking": "B-1", "state": "open"}, ...]}` lautata hai, is reference ki saari bookings jo uski list abhi dikhati hai. Ye bhi time out ho sakta hai: tab `{"status": 0}` lautata hai aur kuch nahi batata.
- `client.sleep(s)` `s` second rukta hai.

Status ke baad:

- `201`: pickup book ho gaya;
- `0`, `500`, `502` ya `504`: **kisi ko pata nahi**. Jo booking ho gayi, wo call ke zyada se zyada `lag` second baad list mein hoti hai;
- `429` ya `503`: pakka book nahi hua, aur tum phir try kar sakte ho;
- kuch aur: book nahi hua aur kabhi hoga bhi nahi: ruk jao.

Open booking ka number return karo, ya `None` jab ant mein koi na ho. `book` zyada se zyada `tries` baar call karo. Do open bookings **kabhi** nahi honi chahiye, aur aisi koi open booking peeche na rahe jo tumne batayi na ho. Jis booking ka `state` `"cancelled"` hai wo purani hai aur uske liye rider nahi aata. Tumhari pehli call se pehle `ref` ki koi open booking nahi hai.

`lag` se zyada kitna rukna hai aur `find` kitni baar call karna hai, ye tum par hai.
