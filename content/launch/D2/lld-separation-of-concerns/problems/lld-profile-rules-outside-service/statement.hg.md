**`ProfileService` se niyam bahar nikaalo**, taaki har hostel apne niyam laga sake.

Purani service starter mein tumhare hisse mein hai. Uski limits `save` ke andar likhi hain, aur wo pehli problem par ruk jaati hai. Ab har hostel apni niyamon ki list deta hai.

Diya hua hai: `Profile`, jisme name, age aur city hain, aur do interfaces:

- `Rule` mein `problem(profile)` hai. Kya galat hai, uska ek word return karta hai, ya sab theek ho to khaali text `""`.
- `ProfileStore` mein `put(profile)` hai. Wo profile ko rakh leta hai.

Likho:

- `NameRule(least, most)`: name mein `least` se kam letters hon to `short-name`, aur `most` se zyada hon to `long-name` kehta hai.
- `AgeRule(least)`: age `least` se kam ho to `too-young` kehta hai.
- `ProfileService(rules, store)` jisme do methods hain. Dono **saari** problems ki list return karte hain, niyamon ke kram mein. Sab theek ho to list khaali hoti hai.
  - `check(profile)` sirf dekhta hai. Wo kabhi store nahi karta.
  - `save(profile)` ek baar `put` call karta hai, aur sirf tab jab koi problem na ho. Wahi profile dobara bhi save ho sakti hai.

Do niyam ek hi word de sakte hain, tab wo list mein do baar hota hai.

Program service banane ke baad bhi apni niyamon ki list badalta rehta hai. Service ke paas wahi niyam rehte hain jo shuru mein the.

Program ke paas apna ek niyam bhi hai, `CityRule`, aur store wahi laata hai.
