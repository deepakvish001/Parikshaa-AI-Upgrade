## Idea

Jab ek insaan do jagah kaam kare to "wo kis society ki hai?" ka ek jawab nahi hota. Uski jagah teen sawaal aate hain: **ye request** kis society ki hai, kya wo wahan kaam karti hai, aur **wahan kis role me**. Pehle ka jawab address deta hai, baaki do ka uski list.

## Ek-ek kadam

**1. `/s/:society` ke liye ek middleware.** Wo uski list me address wali society ki entry dhoondhta hai aur use `req` par rakhta hai. Entry nahi: `404`, unhi words me jo us society ke liye hain jo hai hi nahi.

**2. Role usi entry se.** `req.place.role` *yahan* ka role hai. `places.some((p) => p.role === "supervisor")` use din me bhi supervisor bana deta.

**3. Id aur address ka mel.** Gopal Rose par delete kar sakta hai, aur `/s/rose/visits/1` Palm ka visit hai. Wo dono jagah dekh sakta hai, isliye "kya ye uski kisi society ka hai?" wala check use jaane deta hai, aur Palm ka visit Palm ke supervisor ke bina ud jaata hai. Isliye khoj me dono hain: ye id **aur** ye society.

**4. Uski saari societies saath.** `GET /inside` hi wo jagah hai jahan poori list chalti hai. Wo ye saaf batata hai aur har society ka alag number deta hai, ek jod nahi.

## Society yaad kyun nahi rakhte

Server par ya file ke variable me rakhi "current society" kisi ki nahi hoti: phone likh raha hota hai aur tablet use badal deta hai. `placesOf` me 15 ms lagte hain, aur itne me doosri request use badal chuki hoti hai. Address me society ho to har request apne aap me poori hai, aur saved link kal bhi wahi page kholta hai.

## Customer ke yahan

Kal raat ki rows unke supervisor ke saath baithkar theek karo, akele nahi: kaunse visits galat register me gaye, ye sirf dono gates jaante hain.

[[code-tabs]]
