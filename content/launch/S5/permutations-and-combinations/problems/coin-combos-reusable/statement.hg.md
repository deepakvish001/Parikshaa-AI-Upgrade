School canteen me counter par paise Pinky Aunty leti hain. Aaj unke coin box me `m` tarah ke coins hain, har ek ki alag value rupaye me, aur har tarah ke jitne coins chahiye utne unke paas hain. Ek student ka bill `k` rupaye hai, aur student ko use **theek theek** dena hai, koi change wapas nahi.

Ek **combination** coins ki aisi list hai jo theek `k` banati hai. Ek hi coin value **kitni bhi baar** use ho sakti hai. Sirf ye maayne rakhta hai ki kaunse coins use hue, ye nahi ki kis kram me diye gaye: `2 3` aur `3 2` ek hi combination hain. To har combination ko uske coins **non-decreasing** kram me likho.

**Kram.** Combinations ko dictionary order me list karo: chhote pehle coin wala pehle aata hai; agar pehle coins barabar hain, to chhota doosra coin faisla karta hai; aur aise hi aage. Coins `5 1 2` aur `k = 5` ke liye combinations ye hain:

1. 1 1 1 1 1
2. 1 1 1 2
3. 1 2 2
4. 5

**Har combination isi kram me print karo, har line par ek, coins ek-ek space se alag. Phir combinations ki ginti print karo.** Agar koi combination nahi hai, to sirf ginti `0` print karo.

Coins kisi bhi kram me diye jaate hain. Ek recursive function `findCombos(coins, start, left, cur, lines)` likho (Python aur C me: `find_combos`; starter tumhari language ke exact parameters dikhata hai) jo **sorted** coins par kaam kare. `cur` me ab tak diye gaye coins hain aur `left` wo hai jo abhi dena baaki hai. Function `coins[start]` se aage har coin try karta hai: coin ko `cur` me jodta hai, usi `start` position ke saath khud ko call karta hai (taaki coin phir use ho sake) aur `left` ko coin jitna kam karke, aur coin ko phir hata deta hai. Jaise hi koi coin `left` se bada ho, wo ruk jaata hai, kyunki uske baad ka har coin bhi bada hai. Jab `left` `0` ho, wo `cur` ko `lines` me ek line ke roop me jodta hai. Ye lautata hai ki usne kitne combinations list kiye.
