**`Kit` class likho**, ek first-aid kit jise clone kiya ja sakta hai, aur jisme har kit ke items uske apne hote hain.

`Item` class di hui hai. Item ka ek `name` aur ek `count` hota hai, aur `use(n)` usme se `n` pieces nikaalta hai.

- `Kit(name)` khaali shuru hoti hai; `name()` uska naam return karta hai.
- `add(item)` isi `Item` object ko kit ke ant mein rakhta hai aur `true` return karta hai. Agar kit mein is naam ka item pehle se hai, to kuch nahi badalta aur `false` return hota hai.
- `find(name)` kit ka apna `Item` object return karta hai jiska ye naam hai, ya `null` agar aisa koi nahi. Program us par `use` call karta hai, aur phir kit mein utne kam pieces hote hain.
- `remove(name)` item ko nikaalta hai aur `true` return karta hai, ya `false` agar aisa koi nahi.
- `items()` kit ke items ki list return karta hai, jodne ke kram mein. **List caller ki hai**: program print karke use khaali kar deta hai, aur kit ka kuch nahi khona chahiye.
- `clone(name)` naye naam wali nayi kit return karta hai jisme wahi items hain, usi kram mein aur abhi jitne counts ke saath.

`clone` ke baad ek kit ya uske items par kiya hua kuch bhi doosri mein nahi dikhna chahiye: na `add`, na `remove`, aur na item par `use`.

Count `0` wala item kit mein hi rehta hai. Python mein `null` ka matlab `None` hai.
