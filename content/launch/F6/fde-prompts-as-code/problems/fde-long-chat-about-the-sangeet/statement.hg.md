Lambi chat ko itna kaato ki uska cost `limit` tokens tak rahe, aur chhoote hue messages ke facts saath le jao.

Ek parivaar ek lambi chat mein apna sangeet plan karta hai. Program ne sabse purane messages kaat diye, aur helper ne date phir se poochhi.

**`fit(system, turns, limit, cost)` likho.**

- `system`: system note.
- `turns`: chat, dicts jinme `role`, `content` aur `facts` hain. Roles baari baari aate hain; pehla aur aakhri turn `user` ka hai. `facts` wo hai jo us message mein padha gaya, jaise `{"date": "12 May"}`; aksar khaali hota hai.
- `cost(messages)`: messages ki list ko kitne tokens chahiye.

1. Note aur poori chat ka cost `limit` tak ho to unhe bina badle bhejo.
2. Warna turns **sabse purane se** chhodte jao. Jo bachta hai wo chat ka aakhri hissa hai, bina gap ke, aur `user` turn se shuru hota hai. Guest ka aakhri message hamesha rehta hai.
3. Tab system message hai `system`, ek line break aur ek line, jaise `Left out: 4 messages.` Le jaane layak facts hon to ek space aur `Known so far: date = 12 May; guests = 300.` bhi aata hai. Is line ke bhi tokens lagte hain.
4. Usme chhoote hue turns ke facts hain, naam se sort kiye hue, har ek wahan ki sabse nayi value ke saath. Jo fact kisi **bache hue** turn mein bhi hai, wo usme nahi aata.
5. `limit` tak cost wale saare tareekon mein se wo chuno jo sabse zyada turns rakhta hai.

**Bhejne wale messages return karo**, dicts jinme sirf `role` aur `content` hain, pehle ka role `system`. Koi tareeka fit na ho to `None` return karo.
