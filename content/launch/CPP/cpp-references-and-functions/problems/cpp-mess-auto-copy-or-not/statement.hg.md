`int handle(Register& reg, int kind, int i, int x, int j)` likho: `n` students (`1` se numbered) ke meal coupons ka register. `reg.coupons(i)` student `i` ke coupons ka **reference** deta hai.

- Kind `1`, khana: student `i` se `x` coupons lo aur bache hue do.
- Kind `2`, sirf sawaal: `x` ke khane ke baad kitne bachenge, wo do. Register na badle.
- Kind `3`, gift: `x` coupons student `i` se student `j` ko do aur baad mein `i` ke paas jo ho wo do. `i` aur `j` same hon to kuch nahi badalta.

Har kind mein `i` ke paas `x` se kam coupons hon to kuch mat badlo aur `-1` do.

Program tumhara function call karke print karta hai; kind `1` aur `2` mein `j = i` bhejta hai.
