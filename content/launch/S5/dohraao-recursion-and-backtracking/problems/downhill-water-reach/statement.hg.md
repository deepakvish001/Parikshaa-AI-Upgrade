Ranikhet ek pahadi shehar hai, aur uska paani pipes ke ek tree se aata hai. `n` paani ke tanks hain, **sabse upar se sabse neeche tak** `1` se `n` numbered: tank `1` pahadi par sabse upar hai aur tank `n` sabse neeche, aur koi do tanks ek unchai par nahi. To bada number hamesha neecha tank hai.

Ek tank **main tank** hai. Har doosre tank `v` ko pipe tree me apne upar ke theek ek tank se pipe milta hai, uska **parent** `p_v`. Pipes parent se uske children ki taraf jaate hain, main tank se door. Kisi bhi tank se parents follow karte rehne par hamesha main tank aata hai.

Aaj raat bijli gayi hai, aur pumps band hain. Paani tank `v` se uske child `c` tak pipe se ab bhi beh sakta hai, par **sirf dhalaan par neeche**: tabhi jab `c` `v` se neeche ho, yaani `c > v`. Paani kabhi child se wapas parent tak nahi behta.

Tank `v` ki **reach** un tanks ki ginti hai jinhe paani milta hai agar sirf tank `v` me paani daala jaaye, tank `v` ko bhi gin kar. Paani `v` se pipe tree me neeche jaata hai, har us neeche jaane wale pipe se jo use milta hai.

**Kisi bhi tank ki sabse badi reach, aur saare `n` tanks ki reaches ka jod print karo.**

Ek function `waterReach(parent)` likho (Python aur C me: `water_reach`) jo dono numbers lautaaye.

Pipe tree `10^5` tanks ki ek akeli chain ho sakta hai, to ek natural recursive solution `10^5` calls gehra jaata hai. Ye kai languages ke default stack ki seema se zyada hai. Reaches ka jod `5000050000` jitna bada ho sakta hai: uske liye 64-bit integer lo (C++ aur C me `long long`, Java me `long`).
