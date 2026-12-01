Ek bahut aam shape: tum input ko baant-te ya group karte ho, har group ki ek cost hai, aur problem kehta hai **sabse badi cost ko jitna ho sake utna chhota karo**. Aam shabd: "sabse chhota possible maximum", "sabse kam capacity", "sabse chhoti sabse lambi walk".

Ise first true ki tarah likho: **"kya har group ki cost zyada se zyada x ho sakti hai?"** Bada x ise sirf aasaan banata hai, to ye F...F T...T hai. Check ek greedy hai jo **har group ko jitna bada ho sake utna banata hai** jab tak uski cost zyada se zyada x rahe, aur groups ginta hai.

**Water tanks.** Ek gali me ghar `3 41 9 17 30 52 25 60 48` metres par hain. Hum k = 3 water tanks kahin bhi rakh sakte hain, aur chahte hain ki ghar se uske sabse paas wale tank tak ki sabse lambi walk jitni ho sake chhoti ho.

- **Decision:** sabse lambi walk d ho, to kya 3 tanks kaafi hain?
- **Check:** gharon ko sort karo. Jo sabse baayen ghar abhi serve nahi hua, use uske theek d metres daayen ek tank milta hai. Wo tank us pehle ghar se 2d metres tak ke har ghar ko serve karta hai. Dohraao, aur tanks gino.
- **Greedy sahi kyun hai:** sabse baayen unserved ghar ko d ke andar koi tank chahiye. Us tank ko jitna daayen allowed hai, ghar + d par, rakhne se wo har wo ghar serve hota hai jo baaki choices serve karti hain, aur shayad aur bhi. Ye ek exchange hai: kisi bhi plan ke pehle tank ko hamare wale se swap karo, aur plan valid rehta hai.
- **Range:** `lo = 0` (har ghar ka apna tank) aur `hi` = aakhri ghar - pehla ghar (pehle ghar + `hi` par 1 tank sab tak pahunchta hai).

| d | 6 | 7 | 8 | 9 |
|---|---|---|---|---|
| chahiye tanks | 4 | 4 | 3 | 3 |

To d = 8: tanks 11, 33 aur 56 par. Hal kiya udaharan 3 yahi print karta hai, aur ise 9 sorted gharon ko zyada se zyada 3 blocks me baantne ke har tareeke se check karta hai.

Yahi shape parcels ko fixed order me vans me load karna (sabse chhoti capacity), chapters ko readers me baantna (sabse chhota sabse bada block), ya road ko k legs me kaatna (sabse chhota sabse lamba leg) bhi cover karta hai. Har ek me check hai "**group ko jitna bada ho sake utna banao, phir agla group shuru karo**". Sirf group ki cost badalti hai.
