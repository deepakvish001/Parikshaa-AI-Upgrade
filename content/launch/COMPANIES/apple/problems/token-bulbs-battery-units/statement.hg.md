Ek mandir token number ko `B` bulbs ke board par binary me dikhata hai. Bulb `0` sabse chhota bit hai aur bulb `B-1` sabse bada. Bulb tab jalta hai jab uska bit `1` ho.

Number ek baar me theek `1` badhta hai. `2^B - 1` ke baad phir `0` aata hai. Jab bhi koi bulb **badalta** hai (band se chaalu, ya chaalu se band), wo battery leta hai: bulb `i` har badlaav par `cost[i]` units leta hai.

Tumhe `q` alag shifts milti hain. Shift shuru hote waqt board par `a` pehle se dikh raha hai, aur phir number `t` baar badhta hai.

**Har shift ke liye batao ki kul kitne battery units lage.** Shuru me `a` dikhne ki koi keemat nahi.

Function `bulbUnits(cost, a, t)` likho (Python aur C me: `bulb_units`) jo ek shift ka jawab de.
