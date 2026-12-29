Kuch scores me bias (**nudges**) jodkar aur banned words hatakar sabse bade score wala word chuno. Words `0` se `n-1` tak numbered hain.

- **Nudge** ek word ke score me number jodta hai. Number negative ho sakta hai. Ek hi word ko kai baar nudge ho to **saare** nudges jodte hain.
- **Banned** word kabhi nahi bola ja sakta, score ya nudges kitne bhi zyada hon.

**`nudged_pick(scores, ids, values, banned)` likho.** `scores` 1-D float array hai. `ids` aur `values` same length ke 1-D arrays hain: word `ids[j]` ko nudge `values[j]` milta hai. `banned` word numbers ka 1-D integer array hai aur ek word do baar likh sakta hai. `ids` aur `banned` khaali bhi ho sakte hain.

Bole jaane wale word ka number aur nudges ke baad uska score return karo. Kai words ka sabse bada score barabar ho to **sabse chhota** number do. Saare words banned hon to `-1` aur `0.0` return karo.
