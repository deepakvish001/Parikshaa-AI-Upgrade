Hostel warden ke paas roll numbers ka raat ka register hai. Class `Register` likhi hui hai aur badal nahi sakti. Usmein `boolean add(int roll)` (roll pehle se ho to false), `int addAll(int[] rolls)` (kitne jude wo lautaata hai), `boolean remove(int roll)` (roll na ho to false) aur `int size()` hain. Uska `addAll` `add` ko call karta hai.

Jab warden tries ginne ka faisla karti hain, tab register mein kuch rolls pehle se hain. **Class `TallyRegister` likho.** `new TallyRegister(old)` **usi** register object par kaam karta hai. Ismein `add`, `addAll`, `remove` aur `size` usi matlab ke saath hain, aur `int tries()`: is object ke `add` aur `addAll` ko diye gaye rolls ki ginti, chahe jude ho ya nahi.

Har command ke baad program `old.size()` bhi print karta hai.
