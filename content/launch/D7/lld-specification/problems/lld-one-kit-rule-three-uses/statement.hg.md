**`AtLeast`, `AtMost`, `Every` aur `When` rules likho, aur `KitDesk` class, jo ek hi rule se kit check kare, kai kits filter kare aur nayi kit banaye.** Ek picnic company plates, spoons, cups aur bowls ko kits mein pack karti hai.

`Kit(plates, spoons, cups, bowls)` di hui hai. Uske paas `get(field)`, `set(field, n)`, `total()` (chaaron ki ginti milakar) aur `copy()` hain. `Rule` interface bhi diya hua hai, do methods ke saath:

- `accepts(kit)` batata hai ki kit rule maanti hai ya nahi. Wo kit ko kabhi nahi badalta.
- `lift(kit)` is kit ki ginti badhata hai, har ek ko utna hi jitna rule ko us waqt mili ginti ke liye chahiye. Wo ginti kabhi kam nahi karta aur kuch return nahi karta.

Tumhare rules:

- `AtLeast(field, n)` `n` ya zyada leta hai. Uska `lift` chhoti ginti ko `n` tak badhata hai.
- `AtMost(field, n)` `n` ya kam leta hai. Uska `lift` kuch nahi karta.
- `Every(rules)` tab leta hai jab uske saare rules lein. Uska `lift` har ek se ek baar lift karta hai, kram mein.
- `When(field, n, rule)`: agar kit mein `field` `n` ya zyada hai, to `rule` maanna zaroori hai, aur `lift` usi se lift karta hai. Nahi to `When` le leta hai, aur `lift` kuch nahi karta.

`KitDesk(rule)` ke teen methods hain. Desk aur uske saare jawab isi ek rule se chalte hain:

- `check(kit)` true ya false deta hai. Kit waisi hi rehti hai.
- `filter(kits)` un kits ki nayi list deta hai jo li gayi, usi kram mein. Usme wahi kit objects hain, copies nahi. Kits aur di hui list waisi hi rehti hain.
- `build()` **sabse chhoti kit jo li jaaye** wo deta hai, ya kuch nahi (`None`, `null`, `nullptr`) jab aisi kit ho hi nahi. Sabse chhoti ka matlab hai ki kisi bhi li jaane wali kit mein koi field isse kam nahi. In rules ke saath aisi kit hamesha hoti hai agar koi bhi kit li ja sakti ho. Har call nayi `Kit` deta hai, kyunki program mili hui kits ko badalta hai.

Ek `lift` kaafi nahi bhi ho sakta: der se badhi ginti us rule ko jaga sakti hai jisse pehle poochha gaya tha.

Program ka apna ek rule hai, `NoFewer(a, b)`: field `a` kam se kam utna ho jitna field `b`. Wo tumhare rules ke dono methods seedhe bhi use karta hai.
