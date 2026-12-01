Nikhil apni hostel almari ke liye ek chhota lock bana raha hai. Code jaanchne ke liye lock ko **`b` ki power `e`, modulo `m`** chahiye: `b^e` ko `m` se divide karne par bachne wala remainder. Numbers bahut bade hain: `b` aur `e` dono `10^18` tak ho sakte hain, to `b^e` me itne digits hain jitne koi computer rakh nahi sakta.

Tumhe `t` lines `b e m` milti hain. Har line ke liye **`b^e mod m` print karo**.

Isse ek recursive function, **fast power**, se likho:

- `fastPow(b, e, m)` `b^e % m` lautata hai, aise base `b` ke liye jo pehle se reduce ho chuka hai, `0 ≤ b < m`.
- Base case `e == 0` hai: `b^0 = 1`, to `1 % m` lautao. (Jab `m = 1`, har remainder 0 hai, ye bhi.)
- Recursive case me `half = fastPow(b, e / 2, m)` **ek baar** nikaalo (integer division). Phir jawab `half · half % m` hai, aur agar `e` odd hai to ek baar aur `b` se multiply karo aur phir `% m` lo.
- **Pehli call se pehle**, `b` ko `b % m` se reduce karo. Tab har product `m ≤ 10^9` se chhote do numbers ka hota hai, to wo `10^18` se neeche rehta hai aur 64 bits me aa jaata hai.

Har call `e` ko aadha karti hai, to recursion zyada se zyada 61 calls gehri hai. `fastPow(b, e / 2, m)` ko ek ki jagah do baar bulane se jawab wahi aata hai, par `2e` se zyada calls hoti hain: bahut zyada dheema.
