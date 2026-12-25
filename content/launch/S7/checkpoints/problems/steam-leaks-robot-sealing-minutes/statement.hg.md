Factory ke ek lambe steam pipe me `n` leaks hain. Leak `i` position `pos[i]` metre par hai aur jab tak band na ho, **har minute** `loss[i]` litre steam gavata hai.

Ek repair robot position `start` se shuru karta hai. Wo kisi bhi taraf 1 metre prati minute chalta hai. Leak band karne ke liye use us par khada hokar theek **1 minute** kaam karna padta hai; us minute me bhi leak steam gavata hai. Ek safety rule hai: robot **pehli baar** kisi khule leak par pahunche to aage badhne se pehle use band karna hi padta hai. Wo khule leak ko paar karke nahi ja sakta.

**Sab leaks band hone tak sabse kam total steam nuksaan batao.**

Function `leastSteam(start, pos, loss)` likho (Python aur C me: `least_steam`) jo ye total lautaye.
