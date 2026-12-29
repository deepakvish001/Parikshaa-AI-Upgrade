`n` tractor ek patli road par position `D` wale gate ki taraf jaate hain. Tractor `i` position `p` par hai aur constant speed `v` se gate ki taraf chalta hai.

Koi **overtake** nahi kar sakta. Tez wala aage ke dheeme ko pakde to uske theek peechhe chalta hai, aur dono dheemi speed par ek **kaafila** ban jaate hain. Kaafile ko pakadne wala usme jud jaata hai. **Theek gate par** pakadna bhi usi kaafile me ginta hai. Jo gate ke baad hi pakad paata, wo pakadta hi nahi.

**Kitne kaafile gate tak pahunchte hain, aur har ek me kitne tractor, pahunchne ke order me print karo.**

Jaise gate 12 par ho, 10 par speed 1 wala aur 8 par speed 4 wala akele time 2 aur 1/2 par pahunchte, isliye dono time 2 par saath pahunchte hain: 2 ka ek kaafila.

`convoys(D, tractors)` function likho jo sizes lautaaye, pehle pahunchne wala pehle. Arrival times `999999999 / 999999998` jaise fractions hain, aur do alag times itne paas ho sakte hain ki `double` fark na bata paaye: 64-bit integers se theek theek compare karo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`). 30000 tractor ho sakte hain.
