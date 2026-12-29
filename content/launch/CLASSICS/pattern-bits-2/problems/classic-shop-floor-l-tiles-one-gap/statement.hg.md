**`side × side` board ki ek cell chhodkar har cell ko L-shape tiles se dhako, bina overlap ke aur board ke bahar kuch nahi.** Yahan `side = 2^k`, aur khaali cell row `r`, column `c` par hai.

Har tile letter **L** ke shape ka hai aur theek teen cells dhakta hai: kisi `2 × 2` square ki chaar me se teen cells, kisi bhi taraf ghuma kar. Tiles ko `1` se number do aur har cell par us tile ka number likho jo use dhakta hai. Khaali cell par `0` aata hai. Aisa cover hamesha hota hai; agar kai hon to koi bhi ek print karo.

Function `paveFloor(k, r, c)` likho (Python aur C me: `pave_floor`) jo farsh bhare.
