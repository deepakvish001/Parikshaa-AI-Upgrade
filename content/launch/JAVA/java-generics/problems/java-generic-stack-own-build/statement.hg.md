Generic class `Pile<T>` likho: nayi cheez **upar** jaati hai aur sirf upar wali li ja sakti hai.

- `void push(T item)`: `item` upar rakho.
- `T pop()`: upar wala item hata kar lautaao; khaali ho to `null`.
- `T look(int depth)`: us gehrai wala item, bina hataaye. Depth `1` sabse upar, `2` uske neeche. `depth` se kam items hon to `null`.
- `int size()`: kitne items.

Program ek `Pile<Integer>` (plate numbers) aur ek `Pile<String>` (chits par naam) banata hai aur dono saath use karta hai. Pile ki koi fixed limit nahi.
