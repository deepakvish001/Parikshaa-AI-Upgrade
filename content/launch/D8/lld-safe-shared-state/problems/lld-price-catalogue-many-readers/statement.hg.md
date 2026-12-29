**`Catalogue` class likho**: dukaan ke naam aur daam, jinhe bahut saare threads padhte hain aur kam badalte hain.

Do interfaces diye hue hain. `Filter` mein `accepts(name, price)` hai, `Rule` mein `next(name, price)`, jo naya price batata hai. Dono program ke hain aur slow hain.

- `Catalogue()` khaali shuru hota hai.
- `int price(String name)`: price, ya `-1` jab naam nahi hai.
- `int put(String name, int price)`: price rakhta hai aur purana return karta hai, ya `-1`.
- `int priceOr(String name, int first)`: price return karta hai; jo naam nahi hai use pehle `first` price ke saath jodta hai. Ye sab ek hi step hai.
- `List<String> find(Filter filter)`: jo naam filter accept kare, alphabetical order mein. Filter se har item ke liye ek baar poocha jaata hai, isi kram mein.
- `boolean reprice(Rule rule)`: har item ko rule ka naya price deta hai, har item ke liye ek baar poochkar, alphabetical order mein. `1` se neeche ka jawab matlab "mana hai": tab **koi bhi** price nahi badalta aur `reprice` `false` deta hai. Rule throw kare tab bhi kuch nahi badalta aur exception caller tak jaata hai.
- `SortedMap<String, Integer> snapshot()`: saare items jaise abhi hain. Catalogue ke baad ke change isme nahi dikhte, aur caller iske saath kuch bhi kare, catalogue nahi badalta. Ye badalne se mana kar sakta hai.

Kai threads ke saath ye sach rehna chahiye:

- Kai `find` calls **ek hi waqt** chalti hain; koi doosri ka wait nahi karti.
- `find` items ko waisa dekhta hai jaise wo uske shuru hote waqt the. Beech ka `put` usme nahi dikhta.
- Aadha hua `reprice` kabhi kisi ko nahi dikhta: saare price purane hain, ya saare naye.
- Change kabhi khote nahi: `reprice` ke beech ka `put` uske baad aata hai.
