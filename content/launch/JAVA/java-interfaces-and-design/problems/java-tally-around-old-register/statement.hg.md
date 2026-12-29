`TallyRegister` likho, jo maujood `Register` ko offer hue roll numbers gine.

`Register` likha hua hai aur badal nahi sakta: `boolean add(int roll)` (pehle se ho to false), `int addAll(int[] rolls)` (kitne jude), `boolean remove(int roll)` (na ho to false) aur `int size()`. Uska `addAll` `add` call karta hai.

`new TallyRegister(old)` **usi** register object par kaam karta hai, jisme pehle se rolls ho sakte hain. Isme `add`, `addAll`, `remove`, `size` usi matlab ke saath, aur `int tries()`: is object se `add` aur `addAll` ko offer hue rolls, accept hue ya nahi.

Har command ke baad program `old.size()` bhi print karta hai.
