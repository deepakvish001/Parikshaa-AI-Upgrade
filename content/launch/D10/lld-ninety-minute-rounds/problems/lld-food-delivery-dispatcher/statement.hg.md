**`Nearest`, `FewestDone` aur `Dispatcher` classes likho**, jo har food order ek rider ko dete hain.

Do interfaces diye hue hain. `RiderRule` mein `cost(steps, done)` hai: `steps` rider se restaurant tak ka raasta hai, `|x1 - x2| + |y1 - y2|`, aur `done` rider ke ab tak deliver kiye orders ki ginti. Sabse kam cost wala rider order paata hai. `Log` mein `assigned(order, rider)` hai; **jab bhi** kisi rider ko order mile, ise ek baar call karo. Program ke paas apna log aur apna ek rule hai, `Mixed`.

- `Nearest()`: cost `steps` hai. `FewestDone()`: cost `done` hai.
- `Dispatcher(rule, log)` bina riders ke shuru hota hai.
  - `addRider(rider, x, y)`: rider is jagah se kaam shuru karta hai. Naam pehle se ho to false.
  - `order(id, fromX, fromY, toX, toY)`: naya order, restaurant se ghar tak. Free rider ko turant milta hai; koi free na ho to wait karta hai. Uska status return hota hai, ya `no` jab id pehle istemal ho chuki ho.
  - `delivered(id)`: rider ab ghar par hai, uska ek order aur done hua, aur wo free hai. False jab order kisi rider ke paas nahi.
  - `cancel(id)`: false jab order na wait kar raha ho na rider ke paas ho. Jis rider ke paas tha wo free hai aur wahin khada hai jahan order milte waqt tha; kuch bhi done nahi gina jaata.
  - `rest(rider)`: use naye order nahi milte, par jo hai wo rehta hai. False jab pata na ho ya pehle se rest par ho.
  - `back(rider)`: wo phir kaam karta hai. False jab pata na ho ya rest par na ho.
  - `setRule(rule)`: ab se aane wale orders ke liye.
  - `status(id)`: `waiting`, `on:rider` (jaise `on:ravi`), `done`, `cancelled` ya `unknown`.

Rider **free** tab hai jab uske paas order nahi aur wo rest par nahi. Do free riders ki cost barabar ho to pehle joda gaya rider order paata hai. Jab bhi koi rider free hota hai (joda gaya, delivered, cancelled ya back), use sabse purana waiting order turant milta hai, rule kuch bhi kahe.

Python mein methods `add_rider` aur `set_rule` hain; baaki ke naam wahi hain.
