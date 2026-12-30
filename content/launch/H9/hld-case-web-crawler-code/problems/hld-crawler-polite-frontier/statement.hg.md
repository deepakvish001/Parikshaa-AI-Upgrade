**Ek class `Frontier` likho jo tay kare ki crawler agla page kaunsa laaye, bina kisi server machine ko pareshaan kiye aur bina endless links me khoye.**

Ek archive gaon aur schools ki sites copy karta hai. Kai sites ek hi machine par ho sakti hain. Program ek `Frontier(gap, deep, limit, machine)` banata hai, jahan `machine` ek dict hai: har site se uski machine ka naam. Phir wo teen methods call karta hai. `now` seconds me samay hai; wo kabhi peeche nahi jaata.

`add(url, priority, depth)`: ek link mila. Uski site `url` ka pehle `/` se pehle wala hissa hai; wo har url me hota hai. `depth` batata hai ki start page se us tak kitne links hain. Ye shartein isi kram me dekho; jo pehli sach ho, uska shabd lautao:

1. `"deep"` agar `depth`, `deep` se zyada hai.
2. `"seen"` agar ye `url` pehle kabhi queue ho chuka hai, chahe uske baad uska kuch bhi hua ho.
3. `"full"` agar uski site ke `limit` urls ab tak queue ho chuke hain.
4. `"queued"` warna. Sirf isi case me page intezaar karne lagta hai aur queue hue urls me gina jaata hai.

Isliye jo url `"deep"` tha wo baad me queue ho sakta hai, jab us tak chhota raasta mile.

`take(now)`: ek worker khaali hai. Un intezaar karte pages ko dekho jinki machine **free** hai, aur sabse badi `priority` wala url lautao; barabar walon me jo pehle queue hua. Wo page ab **out** hai. Aisa koi page na ho to `None` lautao.

`done(now, url, ok)`: jo page out tha uska fetch khatam hua.

- `ok` true hai: page poora hua, aur machine ka pause wapas `gap` ho jaata hai.
- `ok` false hai: machine bahut busy thi. Uska pause double hota hai, par `8 * gap` se upar kabhi nahi. Page phir intezaar karta hai, apni purani priority aur barabar walon me apni purani jagah ke saath; `limit` ke liye wo dobara nahi gina jaata.

**Machine free kab hai?** Shuru me wo free hai aur uska pause `gap` hai. Jab tak uska koi page out hai, wo free nahi hai. `now` samay par `done` ke baad wo `now + pause` se phir free hai, naye pause ke saath.

**Java, C++ aur JavaScript me.**

- `machine` Java me `Map<String, String>` hai, C++ me `map<string, string>` aur JavaScript me `Map`. Key site hai, aur value uski machine ka naam.
- Jab koi page nahi bheja ja sakta, tab `take` Java aur JavaScript me `null` lautata hai. C++ me wo `optional<string>` lautata hai, yaani tab `nullopt`.
