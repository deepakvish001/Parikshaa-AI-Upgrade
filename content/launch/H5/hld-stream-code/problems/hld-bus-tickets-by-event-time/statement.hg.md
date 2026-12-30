**Ek class `Tickets` likho jo har route aur time window ke bus tickets gine, bikri ke samay ke hisaab se, chahe kai bikriyan tum tak der se pahunchein.**

Bikri kuch **feeds** se aati hai, har depot ki ek. Jis bus me signal nahi hota, wo baad me bhejti hai, isliye feed me samay peeche ja sakta hai.

Program ek `Tickets(feeds, size, late)` banata hai. Feeds ke number 0 se shuru hote hain aur shuru me sab open hain. Samay poore seconds me hai.

- **Window:** `time` par hui bikri us window ki hai jo `time - time % size` par shuru aur shuruaat + `size` par khatam hoti hai; khud ant window ke bahar hai.
- **Mark:** har open feed ke liye ab tak bheja gaya sabse bada `time` lo. Mark in values me sabse chhoti value minus `late` hai. Jab tak kisi open feed ne kuch nahi bheja, koi mark nahi hai aur koi window final nahi hai. Jab saari feeds closed hon, har window final hai.
- **Final:** window tab final hai jab uska ant mark se chhota ya barabar ho.

Teen methods likho:

- `add(feed, route, time)` ek bikri leta hai. Agar uski window pehle se final hai, to kuch mat badlo aur `False` lautao. Warna use gino aur `True` lautao. Faisla sirf window karti hai: mark se purani bikri bhi ginti me aati hai agar uski window final nahi hai.
- `close(feed)` batata hai ki ye feed ab kuch nahi bhejegi. Uske baad mark nikalte waqt use nahi gina jaata.
- `final()` wo ginti lautata hai jo final ho chuki hai aur pehle nahi lautayi gayi: `(start, route, count)` ki list, `start` se sorted, phir `route` se, number ki tarah. Kisi window me jis route ki koi bikri nahi hui, wo us window ki list me nahi aata. Kuch naya na ho: `[]`.

Program har `add` aur har `close` ke baad `final()` call karta hai.

**Java, C++ aur JavaScript me.**

- Java aur C++ me method ka naam `finals` hai, kyunki Java me `final` ek reserved word hai.
- Java aur C++: wo `FinalCount` ki list lautata hai, har ek me `start`, `route` aur `count`.
- JavaScript: `final` ek array lautata hai, jiska har item `{ start, route, count }` hai.
