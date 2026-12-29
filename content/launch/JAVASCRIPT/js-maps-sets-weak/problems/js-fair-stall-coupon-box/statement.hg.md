**Function `makeBox()` likho**, jo har stall **object**, jaise `{ name: "chaat" }`, ke coupons gine. Do stalls ka naam ek ho sakta hai, phir bhi wo do stalls hain. Naam badla hua stall wahi stall hai. Stall ki **copy** ek naya stall hai jiske paas koi coupon nahi.

Wo teen methods wala object return karta hai:
- `give(stall, c)` us stall mein `c` coupons jodta hai aur uska total return karta hai;
- `total(stall)` us stall ke coupons deta hai, kabhi nahi mile to `0`;
- `served()` batata hai ki kitne alag stalls ko coupons mile hain.

**Stall object mein kuch mat jodo.** Tumhare function ke aas paas ka program stalls banata, rename aur copy karta hai, tumhare methods call karta hai, aur unka return print karta hai.
