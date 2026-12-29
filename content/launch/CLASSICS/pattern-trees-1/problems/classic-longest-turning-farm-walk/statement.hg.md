Binary tree me neeche jaata wo sabse lamba path dhoondo jo har kadam par ulti taraf mude. Har junction se zyada se zyada ek raasta **left** ko aur ek **right** ko jaata hai, aur gate root hai.

Walk **neeche ki taraf** chalti hai: left, right, left, ... ya right, left, right, ... Wo **kisi bhi** junction se shuru ho sakti hai, pehla kadam kisi bhi side ja sakta hai, aur kahin bhi ruk sakti hai.

**Aisi walk me sabse zyada kitne kadam ho sakte hain?** Do junctions ke beech ka ek raasta ek kadam hai. `longestZigzag(n, left, right)` likho (Python aur C me: `longest_zigzag`): junction `1` gate hai, `left[i]` aur `right[i]` junction `i` ke neeche wale junctions hain, `0` matlab koi nahi. Tree bahut gehra ho sakta hai.
