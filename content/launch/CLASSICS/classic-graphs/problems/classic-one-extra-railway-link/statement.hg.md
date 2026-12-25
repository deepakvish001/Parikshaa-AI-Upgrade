Ek railway me stations `1` se `n` tak hain aur one-way links hain. Link `u v` station `u` se station `v` jaata hai. Network ek **branching line** ki tarah bana tha: ek head station jisme koi link andar nahi aata, baaki har station me theek ek link andar aata hai, aur head se links follow karke har station tak pahunch sakte hain.

Baad me do alag stations ke beech **ek extra link** jod diya gaya. Ab `n` links hain, kisi order me likhe hue. Head kaunsa tha, ye tumhe nahi pata.

**Ek aisa link batao jise hatane se network phir branching line ban jaye.** Agar kai links se kaam ho, to list me sabse **aakhir** me aane wala lo.

Function `extraLink(n, from, to)` likho (Python aur C me: `extra_link`). Link `i` (0 se) `from[i]` se `to[i]` jaata hai. Hatane wale link ki position `i` lautao; program wo link print karta hai.
