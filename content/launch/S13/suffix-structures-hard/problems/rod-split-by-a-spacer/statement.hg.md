Ek chemist do crystal strands study karti hai, jo lowercase letters ki strings `s` aur `t` ke roop me diye hain. Use lagta hai ki pehle strand ka ek rod baad me doosre strand me theek `g` atoms ke ek **spacer** se do hisson me bat gaya.

**Rod** ek string `X + Y` hai, yaani string `X` ke seedhe baad string `Y`, jiske liye

- `X + Y` strand `s` me lagataar atoms ki tarah aata hai, aur
- `X + Z + Y` strand `t` me lagataar atoms ki tarah aata hai, kisi string `Z` ke liye jisme theek `g` atoms hain. `Z` ke atoms kuch bhi ho sakte hain.

`X` ya `Y` khaali ho sakta hai. Par spacer `Z` hamesha poora `t` ke andar hona chahiye.

**Rod ki sabse badi possible length `|X| + |Y|` batao.**

Function `longestRod(s, t, g)` likho (Python aur C me: `longest_rod`) jo ye length lautaye.
