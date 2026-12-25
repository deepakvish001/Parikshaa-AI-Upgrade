Railway control room trains ki ek list ke kai views banata hai. Train ek object `{ name, platform, delay }` hai. Har view ek pehle wale view se ek aur step lagakar banta hai, aur **pehla view waisa hi rehna chahiye**, kyunki usse aur views bhi bante hain.

**Function `chain(items)` likho.** Ye ek object return karta hai jisme ye methods hain:
- `where(test)`: naya view jisme wo items hain jinke liye `test(item, index)` true hai.
- `change(fn)`: naya view jisme har item ki jagah `fn(item, index)` hai.
- `sortedBy(key)`: number `key(item)` se ordered naya view, chhota pehle; barabar numbers apna order rakhte hain.
- `first(k)`: pehle `k` items wala naya view, kam hon to saare.
- `list()`: view ke items ek array mein.

`index` us view mein position hai jis par step lag raha hai, 0 se. Program `list()` se mile array ko badal sakta hai; isse koi view nahi badalna chahiye.
