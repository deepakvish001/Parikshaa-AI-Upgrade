Mess ek register rakhta hai jisme `n` students ke meal coupons hain, number `1` se. `reg.coupons(i)` student `i` ke coupons ka **reference** return karta hai.

**Function `int handle(Register& reg, int kind, int i, int x, int j)` likho.**

- Kind `1`, khana: student `i` se `x` coupons lo aur jo bache wo return karo.
- Kind `2`, sirf sawaal: `x` coupons ke khane ke baad jo bachta, wo return karo. Register badalna nahi chahiye.
- Kind `3`, gift: `x` coupons student `i` se student `j` ko do aur baad mein student `i` ke paas jo hai wo return karo. `i` aur `j` ek hi student ho sakte hain; tab kuch nahi badalta.

Har kind mein, agar student `i` ke paas `x` se kam coupons hain to kuch mat badlo aur `-1` return karo.

Program register padhta hai, tumhara function call karta hai aur print karta hai. Kind `1` aur `2` mein wo `j = i` bhejta hai.
