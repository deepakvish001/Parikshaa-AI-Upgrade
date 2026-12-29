Ek parivaar do hafte tak ek hi lambi chat mein apna sangeet plan karta hai. Model limited tokens hi leta hai, isliye program ne sabse purane messages kaat diye. Kal helper ne function ki date teesri baar poochhi: date pehle hi message mein thi.

**`fit(system, turns, limit, cost)` likho.** `system` system note hai. `turns` ab tak ki chat hai: dicts, `role`, `content` aur `facts` ke saath. Chat baari baari chalti hai, `user` turn se shuru aur usi par khatam hoti hai. `facts` ek dict hai jo doosre program ne us message mein padha, jaise `{"date": "12 May"}`; aksar khaali hota hai. `cost(messages)` batata hai ki messages ki list ko kitne tokens chahiye.

Bhejne wale messages lautao, har ek dict mein sirf `role` aur `content`; pehle ka role `system` hai.

1. Agar note aur poori chat ka cost `limit` tak hai, to unhe bina badle bhejo.
2. Warna turns **sabse purane se** chhodte jao. Jo bachta hai wo chat ka aakhri hissa hai, bina gap ke, aur `user` turn se shuru hota hai. Guest ka aakhri message hamesha rehta hai.
3. Turns chhoote hon to system message ka content hai `system`, ek line break aur unke baare mein ek line: `Left out: 4 messages.` aur, agar le jaane layak facts hon, `Known so far: date = 12 May; guests = 300.` bhi, dono sentences ke beech ek space. Is line ke bhi tokens lagte hain.
4. Usme chhoote hue turns ke facts hain. Wahan koi fact ek se zyada baar bola gaya ho to sabse nayi value chalegi. Jo fact kisi **bache hue** turn mein bhi hai, wo line mein nahi aata, kyunki guest ne use badla ho sakta hai. Facts naam se sort hote hain.
5. `limit` tak cost wale saare tareekon mein se wo chuno jo sabse zyada turns rakhta hai. Ek bhi na ho to `None` lautao: tab insaan sambhalta hai.
