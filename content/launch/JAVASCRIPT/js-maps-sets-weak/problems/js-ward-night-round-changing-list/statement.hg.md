Night nurse ward ki list ek `Set` mein rakhti hai, patient numbers us order mein jisme likhe gaye. Wo list ke aage se ek ek patient ko dekhne jaati hai, aur usi waqt list badalti rehti hai.

Har patient ke kuch **orders** ho sakte hain. Wo diye gaye order mein chalte hain, us patient ki **pehli** visit par:

- `A x`: `x` ko list ke end mein likho. Agar `x` pehle se hai, to kuch nahi badalta.
- `D x`: `x` ko list se kaat do. Agar `x` list par nahi hai, to kuch nahi badalta.
- `B x`: agar `x` list par hai, to use kaat kar end mein dobara likho. Warna kuch nahi badalta.

Round list ko waise hi follow karta hai jaisi wo abhi hai: jo patient apni baari se pehle kat gaya use dekhne nahi jaate, jo end mein likha gaya use isi round mein baad mein dekhte hain, aur jo dekha ja chuka hai aur dobara likha gaya use phir dekhte hain (par uske orders dobara nahi chalte).

**Function `nightRound(ward, orders)` likho.** `ward` numbers ka `Set` hai jise tumhe badalna hai, aur `orders` patient number se `[op, x]` pairs ke array ka `Map` hai. Visit ke order mein patient numbers ka array return karo. Bahar ka program wo array print karta hai aur phir `ward` mein jo bacha hai.
