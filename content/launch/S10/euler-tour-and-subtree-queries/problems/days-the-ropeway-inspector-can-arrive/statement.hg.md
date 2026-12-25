Ek ropeway network me `n` station hain. Station `1` base hai. Baaki har station `u` ek span se `parent[u]` se juda hai, to network ek tree hai.

Ek inspector har din ek naya station check karti hai. Day 1 par wo station `1` check karti hai. Uske baad wo gehri jaati hai: **ek baar kisi branch me kadam rakha, to us branch ke har station ko check karke hi bahar ka koi station check karti hai**. Har station par wo chun sakti hai ki kaun si bina check ki branch me pehle jaaye. Wapas chalne me koi din nahi lagta.

Jaise base ki do branches hon to wo ek poori karti hai aur phir doosri; pehle kaun si, ye wo chunti hai.

**Wo saare din number batao jin par station `v` check ho sakta hai**, uske chunne ke saare tareekon me.

Function `arrivalDays(n, parent, v)` likho (Python aur C me: `arrival_days`) jo ye din badhte kram me lautaye.
