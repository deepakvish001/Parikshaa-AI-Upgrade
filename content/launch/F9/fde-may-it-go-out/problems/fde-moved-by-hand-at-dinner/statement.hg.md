Nikalo ki alarm kab on aur kab off hota hai, do complaint sorters ki galtiyon ko unhi pichhle minuton par compare karke.

Ek food delivery mein naya aur purana version aadhi aadhi complaints ka jawab dete hain. Jab koi galat queue chunta hai, desk complaint ko haath se sahi jagah le jaata hai. Farhan ka pehla alarm sirf hataayi gayi complaints ka hissa dekhta tha. Baarish wale ek Friday ko wo bajta raha, jab dono versions kharab chal rahe the. Naye alarm ko **dono** dekhne hain.

**`alarms(events, minutes, need, gap)` likho.** `events` time se sorted hai; kai events ka minute ek ho sakta hai:

`{"at": 754, "by": "new", "moved": true}`

- `at`: din ka minute.
- `by`: `"new"` ya `"old"`.
- `moved`: desk ne use hataaya ya nahi.

Shuru mein alarm off hai. Har minute `m` par jismein events hain:

1. Pehle us minute ke **saare** events lo.
2. Pichhle `minutes` minute dekho: wo events jinke liye `m - minutes < at <= m`.
3. Agar kisi bhi version ke wahan `need` se kam events hain, to **alarm ko waisa hi rehne do**.
4. Warna har version ke liye wahan ke uske events mein se hataaye gaye ka hissa lo. Alarm on hai jab naye version ka hissa purane ke hisse se `gap` percentage point se **zyada** upar ho, aur off jab aisa na ho.

**Har badlaav ki list return karo**, `[at, "on"]` ya `[at, "off"]` ki tarah, time ke order mein.
