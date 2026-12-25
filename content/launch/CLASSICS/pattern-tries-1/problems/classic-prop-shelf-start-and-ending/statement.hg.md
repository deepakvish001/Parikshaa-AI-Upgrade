Dussehra mele par ban rahi film ke set par prop man apne boxes ek lambi shelf par rakhta hai. Box `i` (`0` se ginti) par ek label hai, chhote letters ka ek word. Do boxes par ek jaisa label ho sakta hai.

Director ko poora label kabhi yaad nahi rehta. Wo bas batati hai ki label **shuru** kaise hota hai aur **khatam** kaise hota hai, aur fit hone wale boxes me se wo box maangti hai jo shelf par sabse baad me rakha gaya, yaani jiska **index sabse bada** hai.

**Ek class banao jo labels rakhe. Har call par wo us label ka sabse bada index lautaye jo `start` se shuru aur `ending` par khatam hota hai.** Aisa koi label na ho to `-1` lautaye. Dono hisse label ke andar overlap kar sakte hain: label `aba` `ab` se shuru hota hai aur `ba` par khatam.

Class `PropShelf` likho: constructor labels ki list leta hai, aur method `latest(start, ending)` index lautata hai (C me: `shelf_build` aur `shelf_latest`).
