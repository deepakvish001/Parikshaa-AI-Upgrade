Ek colony me ek grocery app abhi khula hai, jahan `n` log rehte hain. Ye log `n - 1` dostiyon se jude hain, aur har koi kisi na kisi dosti ki chain se har kisi tak pahunchta hai.

Resident `i` thoda soch kar chalta hai: wo apna pehla order tabhi karta hai jab uske **kam se kam `t_i` direct dost** order kar chuke hon. App resident `i` ko ek free coupon bhi de sakta hai, jiska kharcha `c_i` rupaye hai. Coupon wala resident turant order karta hai, chahe kitne bhi doston ne order kiya ho. Saare coupons pehli subah diye jaate hain, uske baad app bas intezaar karta hai.

`t_i = 0` wala resident bina coupon ke order karta hai. Agar `t_i` uske doston ki ginti se bada hai, to use sirf coupon hi hila sakta hai.

**Coupons ka sabse kam kul kharcha batao jiske baad har resident order kar chuka ho.**

Function `cheapestCoupons(n, t, c, edges)` likho (Python aur C me: `cheapest_coupons`).
