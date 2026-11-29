Mithai ki dukaan **Laddoo Point** loyalty coupons deti hai. Uski purani coupon machine points ko digits ke ek block ki tarah print karti hai, aksar **aage zeros ke saath**: 250 points ka coupon `000250` likh sakta hai. Badi dukaanein thok me kharidti hain, isliye coupon me `18` tak digits ho sakte hain.

Diwali week me har point **double** ginta hai. Dukaan ki maalkin Meenakshi aunty chahti hain ki naya billing screen har coupon ke liye points ko normal number ki tarah aur double points dikhaye.

Tumhe `t` coupons milte hain. Har coupon digits ki ek string hai. **Har coupon ke liye wo number print karo jo wo dikhata hai, phir ek space, phir us number ka 2 guna.** Numbers bina leading zeros ke print karo. Sirf zeros wala coupon, jaise `0000`, `0` dikhata hai.

Function `cleanAndDouble(s)` likho. Ise digit string milti hai aur ye jawab ki line ek string ki tarah lautata hai, jaise `250 500`. Iske aas-paas ka program coupons padhta hai aur tumhara function jo lautata hai wo print karta hai.

Numbers `2147483647` se bahut bade ho sakte hain, isliye **64-bit** numbers lo: C++ me `stoll` ke saath `long long`, Java me `Long.parseLong` ke saath `long`.
