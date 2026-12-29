Ek purani API se theek ek pickup book karo. Usme idempotency keys nahi hain, aur wo kabhi kabhi jawab nahi deti.

Chai ki dukaan ki call time out hui, program ne dobara book kiya, aur ek parcel ke liye do rider aaye. Pehli booking ho chuki thi; sirf jawab kho gaya tha.

**`book_once(client, ref, lag, tries)` likho.** `client` tumhe diya gaya hai:

- `client.book(ref)` tumhare reference par pickup book karta hai aur `{"status": 201, "booking": "B-1"}` ya sirf `status` lautata hai. Usi reference ki doosri booking courier ko pata **nahi** chalti.
- `client.find(ref)` `{"status": 200, "bookings": [{"booking": "B-1", "state": "open"}, ...]}` lautata hai, is reference ki saari bookings jo list abhi dikhati hai. Time out ho to `{"status": 0}` lautata hai aur kuch nahi batata.
- `client.sleep(s)` `s` second rukta hai.

`book` ka status

- `201` ho to pickup book ho gaya;
- `0`, `500`, `502` ya `504` ho to **kisi ko pata nahi**. Jo booking ho gayi, wo call ke zyada se zyada `lag` second baad list mein hoti hai;
- `429` ya `503` ho to pakka book nahi hua, phir try kar sakte ho;
- kuch aur ho to kabhi book nahi hoga: ruk jao.

`book` zyada se zyada `tries` baar call karo. Do open bookings **kabhi** na hon, aur aisi koi open booking na rahe jo tumne batayi nahi. `state` `"cancelled"` wali booking purani hai, uske liye rider nahi aata. Pehli call se pehle `ref` ki koi open booking nahi hai. `lag` se zyada kitna rukna hai aur `find` kitni baar call karna hai, ye tum par hai.

**Open booking ka number return karo**, ya `None` jab ant mein koi na ho.
