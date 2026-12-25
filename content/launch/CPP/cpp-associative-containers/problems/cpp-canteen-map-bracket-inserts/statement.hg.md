Ek college canteen coupon book rakhti hai. Kisi naam ka account **tabhi banta hai jab us naam se coupons khareede jaayein**. Kisi naam ke baare mein poochhne se, ya coupon use karne ki koshish se, kabhi account nahi banna chahiye. Coupons zero ho jaayein tab bhi account book mein rehta hai.

**Class `CouponBook` likho** jismein ye functions hon.
- `void buy(const string& name, int k)` `name` mein `k` coupons jodta hai, account na ho to bana kar.
- `bool use(const string& name)` ek coupon ghatata hai aur `true` deta hai. Account na ho, ya coupon bacha na ho, to kuch nahi badalta aur `false` deta hai.
- `int ask(const string& name)` `name` ke coupons deta hai, ya account na ho to `-1`.
- `const map<string, int>& all() const` poori book deta hai.

Class ke aas paas ka program likha hua hai. Wo poora din chalata hai aur ant mein poori book print karta hai.
