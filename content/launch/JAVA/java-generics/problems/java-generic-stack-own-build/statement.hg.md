Mess counter par do dher hain. Ek mein steel plates hain, har plate par ek number likha hai. Doosre mein kagaz ki chits hain, har chit par student ka naam. Nayi cheez **upar** rakhi jaati hai, aur sirf upar wali cheez uthayi ja sakti hai.

**Generic class `Pile<T>` likho** jisme ye methods hon:

- `void push(T item)` `item` ko upar rakhta hai.
- `T pop()` upar wala item hata kar return karta hai. Pile khaali ho to `null` return karta hai.
- `T look(int depth)` us depth wala item bina hataye return karta hai. Depth `1` sabse upar hai, `2` uske neeche wala. Pile mein `depth` se kam items hon to `null` return karta hai.
- `int size()` batata hai ki pile mein kitne items hain.

Class ke aas paas ka program likha hua hai. Wo plates ke liye `Pile<Integer>` aur chits ke liye `Pile<String>` banata hai, aur dono ek saath use karta hai. Pile ki koi fixed limit nahi hai.
