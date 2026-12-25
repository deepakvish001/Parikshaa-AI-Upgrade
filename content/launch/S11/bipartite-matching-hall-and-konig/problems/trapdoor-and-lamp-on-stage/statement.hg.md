Stage ka farsh `h` rows aur `w` columns ka grid hai. `.` khaali tile hai aur `#` pehle se tooti hui. Tiles chess board jaisi rangi hain: row `r`, column `c` wali tile `r + c` even ho to **dark**, odd ho to **light**.

Stage crew farsh ko mats se dhakta hai. Ek mat do aisi khaali tiles dhakta hai jinki ek side saanjhi ho. Har khaali tile theek ek mat ke neeche honi chahiye.

Ab crew ko ek khaali dark tile me trapdoor kaatna hai aur ek khaali light tile par lamp lagana hai. In do tiles par mat nahi aayega.

**Aise pairs (dark tile, light tile) gino jinke liye baaki saari khaali tiles phir bhi mats se dhaki ja sakein.** Agar abhi wala farsh hi nahi dhaka ja sakta, to `-1` print karo.

Function `goodSpots(h, w, floor)` likho (Python aur C me: `good_spots`) jo ginti lautaye.
