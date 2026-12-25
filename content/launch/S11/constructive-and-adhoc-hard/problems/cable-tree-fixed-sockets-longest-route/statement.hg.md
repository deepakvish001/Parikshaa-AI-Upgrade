Islands ki ek kataar par `n` lighthouses hain. Lighthouse `i` par `d_i` sockets hain, aur **har socket me cable lagna zaroori hai**. Ek cable do alag lighthouses ko jodta hai.

Network ek **tree** hona chahiye: kisi bhi do lighthouses ke beech theek ek raasta.

Message sabse dheere un do lighthouses ke beech jaata hai jo sabse door hain. Chief keeper chahta hai ki us **sabse lambe raaste par theek `D` cables** hon.

**Aisa network print karo, ya bolo ki nahi ban sakta.** Koi bhi sahi network chalega.

Function `cableTree(d, D)` likho (Python aur C me: `cable_tree`) jo cables ko lighthouses ke pairs ki tarah lautaye, ya na ban sake to empty list. C me ye ends `eu` aur `ev` me likhta hai aur cables ki ginti lautata hai (na ho to 0).
