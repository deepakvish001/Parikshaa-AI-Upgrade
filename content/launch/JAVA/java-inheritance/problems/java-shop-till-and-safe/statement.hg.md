`Till` ka child class `ShopTill` likho, jisme safe bhi ho, shuru mein khaali.

`Till` likhi hui hai. Paisa **protected** field `cash` mein hai; `take(a)` paisa jodta hai, aur `pay(a)` `cash` kaafi ho tabhi `a` deta hai, `true` ya `false` lautata hai. Har take aur safal payment `served()` mein ginta hai.

- `ShopTill(int opening)`: cash `opening` se shuru.
- `lock(keep)`: cash `keep` se zyada ho to `keep` se upar ka sab safe mein; warna kuch nahi.
- `pay(a)`: cash kam ho par cash aur safe milakar kaafi ho, to safe se **sirf kam padta amount** cash mein lao, phir pay. Dono milakar bhi kam ho to kuch mat badlo, `false`.
- `safe()`: safe ka paisa.
