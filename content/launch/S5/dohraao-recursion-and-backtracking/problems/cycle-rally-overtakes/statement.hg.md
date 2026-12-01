Leh cycling club `D` km ki sadak par ek time trial karta hai. Riders saath me shuru nahi karte. Wo start line se **ek-ek karke, list ke kram me, `g` seconds ke antar par** nikalte hain: rider 1 second 0 par, rider 2 second `g` par, rider 3 second `2g` par, aur aage.

Har rider poori sadak par **ek jaisi raftaar** rakhta hai: rider `k` har km ke liye `p_k` seconds leta hai. To rider `k` finish par second `(k − 1) · g + D · p_k` par pahunchta hai.

**Overtake** tab hota hai jab baad me shuru karne wala rider pehle shuru karne wale rider ko sadak par kahin paar karta hai. Jo do riders finish line par **ek hi second** par pahunchte hain unhone ek doosre ko overtake nahi kiya: baad wala sirf line par pakad paaya.

Club secretary Tsering ko club notice board ke liye ye number chahiye. **Race me hue kul overtakes print karo.**

Jaise, `D = 10` km, `g = 60` seconds ka antar aur paces `200 180 195 170` ke saath, riders seconds 2000, 1860, 2070 aur 1880 par finish karte hain. Rider 2 rider 1 ko paar karta hai, aur rider 4 riders 1 aur 3 ko. Ye 3 overtakes hain. Rider 4 rider 2 se bhi tez hai, par 120 seconds baad shuru karta hai aur sadak par sirf 100 kama paata hai.

`10^5` tak riders ho sakte hain, to jawab lagbhag `5 · 10^9` ho sakta hai. Iske liye 64-bit number lo (C++ aur C me `long long`, Java me `long`). Riders ki har jodi jaanchna bahut dheema hai. Ek recursive function `sortCount(f, lo, hi)` likho (Python aur C me: `sort_count`) jo riders `lo` se `hi − 1` (0 se ginte hue) ke finish times `f` le, sirf un riders ke beech ke overtakes lautaye, aur unke finish times sorted chhod de.
