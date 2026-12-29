Class `Shelf` likho: book titles rakhe jaane ke order mein, ek **window** jo hamesha abhi ki shelf dikhaye aur **photos** jo kabhi na badlein.

- `void add(String title)`: book ant mein daalo. Ek title do baar ho sakta hai.
- `boolean remove(String title)`: us title ki **pehli** book hatao. Na ho to `false`.
- `List<String> window()`: aisi list jo shelf ke baad ke badlaav dikhaye par apne through koi badlaav na hone de.
- `List<String> photo()`: is pal ke titles. Kabhi nahi badalti, aur har badlaav refuse karti hai.

List badlaav ko `UnsupportedOperationException` throw karke refuse karti hai. Program `window()` **sirf ek baar**, kisi command se pehle, call karta hai.
