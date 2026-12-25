`n` couriers ek tang gali me khade hain, jo ek number line hai. Courier `i`, `pos[i]` par khada hai, aur couriers left se right ke kram me diye gaye hain. Do couriers ek hi point par ho sakte hain. Courier `i` left ya right `speed[i]` metre per second tak chal sakta hai.

Loading se pehle padosiyon me kaafi doori chahiye: courier `i + 1`, courier `i` se kam se kam `gap` metre right me hona chahiye. Gali itni tang hai ki koi aage nahi nikal sakta, to kram wahi rehta hai. Sab couriers ek saath chalte hain, aur gali ke koi ends nahi.

**Wo sabse kam time, seconds me, batao jiske baad gaps sahi ho sakte hain.**

Function `spreadTime(pos, speed, gap)` likho (Python aur C me: `spread_time`) jo ye lautaye.
