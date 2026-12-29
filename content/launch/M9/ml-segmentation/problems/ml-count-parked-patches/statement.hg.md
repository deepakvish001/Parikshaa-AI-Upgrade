Us function mein **bugs dhoondho** jo 0/1 mask (1 = gaadi) ke jude patches ko number deta hai.

Do 1-pixels **padosi** hain agar side share karen; `near = 8` par sirf kona share karne par bhi, `near = 4` par nahi. Do 1-pixels ek patch mein hain jab padosi 1-pixels par chalte hue ek se doosre tak pahunch sako.

1. `least` se **kam** pixels wala har patch hatao.
2. Baaki ko **sabse bade se sabse chhote** ko `1, 2, 3, ...` number do. Size barabar ho to jiska pehla pixel reading order (upar wali row pehle, left se right) mein pehle aaye use chhota number.

Starter ka `number_patches(mask, near, least)` bina error chalta hai aur seedhi pictures sahi aati hain, lekin:

- kuch lambe, ghumavdaar patches do ya zyada ban jaate hain;
- `near = 8` par sirf kone par chhoone wali do gaadiyan kabhi judti hain, kabhi nahi.

**Ise theek karo, ya apna likho.** `mask` `(H, W)` integer array hai. Patch numbers ka `(H, W)` integer array (khaali zameen aur hataaye patches ke liye 0), aur patch 1, 2, 3 aur aage ke sizes ki list return karo. Input ko mat badalna.
