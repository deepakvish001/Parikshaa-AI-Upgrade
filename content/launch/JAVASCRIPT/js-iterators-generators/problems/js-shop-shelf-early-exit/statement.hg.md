Ek dukaan ki shelf par item codes rakhe hain. Jo shelf padhta hai wo use kholta hai, aur likhna padta hai ki padhna kaise khatam hua.

**`function*` use kiye bina function `openShelf(items, log)` likho.** Wo ek iterable lautata hai. Uske `[Symbol.iterator]()` ki har call ek **naya, alag** iterator banati hai aur turant `log("open")` call karti hai.

- `next()` items order mein deta hai. Jab koi item na bache, aisi pehli call `finished C` log karti hai, iterator band ho jaata hai, aur result done hota hai.
- Khule iterator par `return(v)` `stopped C` log karke use band karta hai. Wo hamesha `{ done: true, value: v }` lautata hai.
- Band iterator aage kuch log nahi karta, aur uska `next()` sirf done kehta hai.

`C` us iterator ke diye hue items ki ginti hai. Program aapke iterable ko `for…of`, array destructuring, spread aur haath se use karta hai.
