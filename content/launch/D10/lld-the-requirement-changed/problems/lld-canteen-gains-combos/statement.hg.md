**Chalte hue `Canteen` ko badhao taaki wo plates ko deals mein bech sake**, aur pehli deal `Combo` likho. Tumhare editor ka code neeche ka sab kuch pehle se karta hai, sirf deals nahi.

Jo aaj chalta hai aur waisa hi rehna chahiye:

- `setPrice(item, price)` item ko menu par rakhta hai ya uska daam badalta hai.
- `add(order, item, count)` order par plates rakhta hai. Pehli plates order ko kholti hain. Item menu par na ho ya order band ho to `false`.
- `remove(order, item, count)`: order pata na ho, band ho, ya us item ki plates kam hon to `false`. Jis item ki koi plate na bache wo order se hat jaata hai; dobara jode to aakhir mein aata hai.
- `receipt(order)` lines `name:count:amount` deta hai, har item ki ek, jis kram mein wo rakhe gaye. `total(order)` in amounts ka jod hai. Anjaan order par khaali list aur `0`.
- Khula order aaj ke daam leta hai. `close(order)` receipt aur total ko hamesha ke liye pakka karta hai; order pata na ho ya pehle se band ho to `false`.

Jo naya hai:

- `Deal` interface diya hua hai. `needs()` ek map hai: item se utni plates tak jo ek baar mein lagti hain. `cost(separate)` ek baar ka daam hai, jab uski plates alag se `separate` ki hon.
- `Combo(name, needs, price)` ka daam hamesha `price` hai. Call karne wala apna map `needs` baad mein badal sakta hai; combo uske saath nahi badalna chahiye.
- `addDeal(deal)` saare khule aur aage ke orders ke liye deal jodta hai.
- Deals usi kram mein aazmayi jaati hain jisme judi thi. Har deal utni baar lagti hai jitni bachi hui plates se ho sake, aur wo plates baad ki deals ke liye nahi bachti. `cost(separate)` agar `separate` se kam nahi hai to deal chhod di jaati hai.
- Receipt mein pehle lagi hui deals `name:times:amount` ke roop mein, judne ke kram mein, phir bachi hui plates.

Program ke paas apni ek deal hai, `PercentDeal`, aur wo use baaki sab ki tarah jodta hai.

Python mein methods ke naam `set_price` aur `add_deal` hain.
