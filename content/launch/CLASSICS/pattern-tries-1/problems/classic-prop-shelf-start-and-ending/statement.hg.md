Ek class banao jo diye gaye shuru aur ant wala sabse aakhri label dhoonde. Box `i` (`0` se ginti) par chhote letters ka ek label hai. Do boxes par ek jaisa label ho sakta hai.

**Har call par us label ka sabse bada index lautao jo `start` se shuru aur `ending` par khatam hota hai.** Aisa koi label na ho to `-1` lautao. Dono hisse label ke andar overlap kar sakte hain: label `aba` `ab` se shuru hota hai aur `ba` par khatam.

Class `PropShelf` likho: constructor labels ki list leta hai, aur method `latest(start, ending)` index lautata hai (C me: `shelf_build` aur `shelf_latest`).
