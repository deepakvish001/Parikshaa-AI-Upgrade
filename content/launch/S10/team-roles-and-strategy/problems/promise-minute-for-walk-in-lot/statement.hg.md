Ek trading team ke paas ek hi taraazu hai. Usne pehle se `n` lots ka wada kiya hai: lot `i` ko taraazu par `d[i]` minute chahiye aur use minute `c[i]` tak poora hona hai. Taraazu minute `0` se shuru hota hai, ek time par ek lot weigh karta hai, aur team koi bhi order chun sakti hai. Lot beech me toda nahi jaata.

Ab ek buyer achanak naya lot le aata hai jise `x` minute chahiye. Team ek **wada** dena chahti hai: aisa minute `T` ki saare purane lots phir bhi on time ho sakein aur naya lot minute `T` tak poora ho jaaye.

**Har sawaal `x` ke liye sabse chhota minute `T` batao jiska team wada kar sake.** Sawaal alag alag hain: naya lot purane lots me judta nahi. Agar purane lots hi saare on time nahi ho sakte to `-1` print karo.

Function `promiseTimes(d, c, xs)` likho (Python aur C me: `promise_times`) jo har sawaal ke liye ek `T` lautaye.
