Harbans apni wagon par `n` masale ki boriyan ek row me rakhta hai. Har bori par ek chhota letter hai, uske masale ka letter, to ek bhari wagon `n` length ki string hai.

Market ke paas `m` alag **bundles** ki list hai. Bundle ek word hai, aur wo aisi boriyon ke roop me bikta hai jo theek isi order me saath khadi hon. Boriyon ki row tab bundles me **cut** hoti hai jab use left se right parts me baanta jaaye, har bori ek part me ho aur har part list ka ek bundle ho. Ek bundle kai baar use ho sakta hai.

Same row ke do cuts tab alag hain jab unke parts alag jagahon par khatam hote hain. Harbans aur uska bhai hamesha same row ko apne aap cut karte hain, aur jhagda tabhi hota hai jab row aisa hone de.

**`n` boriyon ki wo rows gino jinhe kam se kam do alag tareekon se cut kiya ja sakta hai**, modulo `1000000007`. Aisi har row ek hi baar gini jaati hai, chahe uske kitne bhi cuts hon.

Function `twoWayRows(n, words)` likho (Python aur C me: `two_way_rows`) jo ye number lautaye.
