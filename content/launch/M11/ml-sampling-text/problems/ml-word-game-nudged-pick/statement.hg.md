Ek word game mein language model apni list ke har word ko ek score deta hai, aur player sabse zyada score wala word bolta hai. Words ke number `0` se `n-1` tak hain.

Pick se pehle game master do tarah se cheezein badal sakta hai:

- **Nudge** kisi ek word ke score mein ek number jodta hai. Ye number negative bhi ho sakta hai. Ek hi word ko kai baar nudge mile to uske **saare** nudges judte hain.
- **Banned** word kabhi nahi bola ja sakta, chahe uska score ya uske nudges kitne bhi bade hon.

**`nudged_pick(scores, ids, values, banned)` likho.** `scores` 1-D float array hai. `ids` aur `values` ek hi length ke 1-D arrays hain: word `ids[j]` ko nudge `values[j]` milta hai. `banned` word numbers ka 1-D integer array hai aur ek word ka naam do baar le sakta hai. `ids` aur `banned` khaali ho sakte hain.

Bole gaye word ka number aur nudges ke baad uska score return karo. Agar kai words ka score sabse zyada aur barabar ho, to **sabse chhota** number return karo. Agar har word banned ho, to `-1` aur `0.0` return karo.
