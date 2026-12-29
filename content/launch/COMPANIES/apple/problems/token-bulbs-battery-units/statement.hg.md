Ek number `B` bulbs par binary me dikhta hai; ginti badhte hue kitni battery lagi, batao. Bulb `0` sabse chhota bit aur bulb `B-1` sabse bada. Bit `1` ho to bulb jalta hai.

Number ek baar me theek `1` badhta hai. `2^B - 1` ke baad phir `0`. Har baar jab bulb **badalta** hai (band se chaalu, ya ulta), battery lagti hai: bulb `i` har badlaav par `cost[i]` units.

`q` alag shifts hain. Shift shuru hote waqt board par `a` pehle se dikh raha hai, phir number `t` baar badhta hai.

**Har shift ke liye kul battery units batao.** Shuru me `a` dikhne ki koi keemat nahi.

Function `bulbUnits(cost, a, t)` likho (Python aur C me: `bulb_units`) jo ek shift ka jawab de.
