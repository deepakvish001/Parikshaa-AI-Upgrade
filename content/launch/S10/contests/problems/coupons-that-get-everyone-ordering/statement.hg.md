Sabse kam total coupon kharcha nikaalo jisse saare `n` residents order karein.

- Residents `n - 1` dostiyon se jude hain, aur har koi kisi na kisi dosti ki chain se har kisi tak pahunchta hai.
- Resident `i` pehla order tabhi karta hai jab uske **kam se kam `t_i` direct dost** order kar chuke hon.
- Resident `i` ke free coupon ka kharcha `c_i` rupaye hai. Coupon wala resident turant order karta hai, chahe kitne bhi doston ne order kiya ho.
- Saare coupons pehli subah diye jaate hain; uske baad app bas intezaar karta hai.
- `t_i = 0` wala bina coupon ke order karta hai. Agar `t_i` doston ki ginti se bada hai, to sirf coupon kaam karta hai.

**Sabse kam kul kharcha lautao jiske baad har resident order kar chuka ho.**

Function `cheapestCoupons(n, t, c, edges)` likho (Python aur C me: `cheapest_coupons`).
