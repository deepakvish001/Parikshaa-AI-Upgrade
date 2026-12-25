School library ek shelf ke titles usi order mein rakhti hai jisme wo rakhe gaye. Teachers ko do cheezein chahiye: ek **window** jo hamesha shelf ko abhi jaisa dikhaye, aur **photos** jo kheenchne ke baad kabhi na badlein.

**Class `Shelf` likho** jisme ye methods hon:

- `void add(String title)` book ko ant mein rakhta hai. Ek hi title do baar ho sakta hai.
- `boolean remove(String title)` us title ki **pehli** book hataata hai. Agar koi nahi hai to `false` deta hai.
- `List<String> window()` aisi list deta hai jo shelf ke baad wale badlav dikhati hai, par apne through har badlav mana karti hai.
- `List<String> photo()` is pal ke titles deta hai. Wo kabhi nahi badalti, aur har badlav mana karti hai.

List badlav ko `UnsupportedOperationException` phenk kar mana karti hai. Program `window()` **sirf ek baar** call karta hai, har command se pehle.
