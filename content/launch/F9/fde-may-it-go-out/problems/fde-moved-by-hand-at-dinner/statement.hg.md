Lucknow mein complaint sorter ka version 2 ek food delivery ki aadhi complaints ka jawab deta hai, purana version baaki aadhi ka. Jab sorter galat queue chunta hai, desk complaint ko haath se sahi jagah le jaata hai. Farhan ne ek alarm lagaya: "15 percent se zyada hataayi jaayein to bajo." Pehle hi baarish wale Friday ko wo poori shaam bajta raha, aur version 2 mein koi galti nahi thi: baarish mein complaints mushkil hoti hain, aur purana version bhi utna hi kharab tha. Use aisa alarm chahiye jo unhi minuton mein **dono** versions ko dekhe.

**`alarms(events, minutes, need, gap)` likho.** `events` time se sorted hai; kai events ka minute ek ho sakta hai:

`{"at": 754, "by": "new", "moved": true}`

`at` din ka minute hai, `by` `"new"` ya `"old"` hai, aur `moved` batata hai ki desk ne use hataaya ya nahi. Jis bhi minute mein events hain, pehle us minute ke **saare** events lo, phir pichhle `minutes` minute dekho: minute `m` par ye wo events hain jinke liye `m - minutes < at <= m`. Har version ke liye wahan ke events mein se hataaye gaye ka hissa lo.

- Agar kisi bhi version ke wahan `need` se kam events hain, to tum bahut kam jaante ho: **alarm ko waisa hi rehne do**.
- Warna alarm on hai jab naye version ka hissa purane ke hisse se `gap` percentage point se **zyada** upar ho, aur off jab aisa na ho.

Shuru mein alarm off hai. Har badlaav ko `[at, "on"]` ya `[at, "off"]` ki tarah time ke order mein return karo.
