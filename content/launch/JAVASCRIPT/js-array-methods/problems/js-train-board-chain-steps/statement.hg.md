**Function `chain(items)` likho**, jo trains ki list ke views step by step banata hai. Train ek object `{ name, platform, delay }` hai. Har step naya view banata hai, aur **pehla view waisa hi rehna chahiye**, kyunki usse aur views bhi bante hain.

`chain(items)` ek object return karta hai jisme ye methods hain:
- `where(test)`: naya view jisme wo items hain jinke liye `test(item, index)` true hai.
- `change(fn)`: naya view jisme har item ki jagah `fn(item, index)` hai.
- `sortedBy(key)`: number `key(item)` se ordered naya view, chhota pehle; barabar numbers apna order rakhte hain.
- `first(k)`: pehle `k` items wala naya view, kam hon to saare.
- `list()`: view ke items ek array mein.

`index` us view mein position hai jis par step lag raha hai, 0 se. Program `list()` se mile array ko badal sakta hai; isse koi view nahi badalna chahiye.
