Ek farsh `h` rows aur `w` columns ka grid hai. `.` khaali tile hai aur `#` tooti hui. Tiles chess board jaisi rangi hain: row `r`, column `c` wali tile `r + c` even ho to **dark**, odd ho to **light**.

Farsh ko mats se dhaka jaata hai. Ek mat do aisi khaali tiles dhakta hai jinki ek side saanjhi ho. Har khaali tile theek ek mat ke neeche honi chahiye.

Ab ek khaali dark tile me trapdoor aur ek khaali light tile par lamp lagta hai. In do tiles par mat nahi aayega.

**Aise pairs (dark tile, light tile) gino jinke liye baaki saari khaali tiles phir bhi mats se dhaki ja sakein.** Agar abhi wala farsh hi nahi dhaka ja sakta, to `-1` print karo.

Function `goodSpots(h, w, floor)` likho (Python aur C me: `good_spots`) jo ginti lautaye.
