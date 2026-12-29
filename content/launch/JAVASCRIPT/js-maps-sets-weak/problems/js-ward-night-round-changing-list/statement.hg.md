**Function `nightRound(ward, orders)` likho.** `ward` patient numbers ka `Set` hai, list ke order mein, jise tumhe badalna hai. `orders` patient number se `[op, x]` pairs ke array ka `Map` hai. Nurse list ke aage se ek ek patient ko dekhti hai.

Patient ke orders diye gaye order mein chalte hain, us patient ki **pehli** visit par:

- `A x`: `x` ko list ke end mein likho. Agar `x` pehle se hai, to kuch nahi badalta.
- `D x`: `x` ko list se kaat do. Agar `x` list par nahi hai, to kuch nahi badalta.
- `B x`: agar `x` list par hai, to use kaat kar end mein dobara likho. Warna kuch nahi badalta.

Round list ko waise hi follow karta hai jaisi wo abhi hai: jo patient apni baari se pehle kat gaya use dekhne nahi jaate, jo end mein likha gaya use isi round mein baad mein dekhte hain, aur jo dekha ja chuka hai aur dobara likha gaya use phir dekhte hain (par uske orders dobara nahi chalte).

Visit ke order mein patient numbers ka array return karo. Bahar ka program wo array print karta hai aur phir `ward` mein jo bacha hai.
