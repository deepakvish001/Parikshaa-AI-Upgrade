**`PhotoFrame` aur `SquareFrame` classes ko theek karo**, taaki koi bhi frame naye size mein ban sake aur hamesha order ke hisaab se nikle.

`Frame` interface diya hua hai. Size centimetre mein hain:

- `width()` aur `height()`.
- `price()`: daam rupaye mein.
- `withWidth(w)`: ek frame return karta hai jo `w` chauda hai aur **is frame jitna hi ooncha**.
- `withHeight(h)`: ek frame return karta hai jo `h` ooncha hai aur **is frame jitna hi chauda**.

Koi frame kabhi badalta nahi: `withWidth` ke baad bhi purane frame ka size aur daam wahi rehta hai.

Dono classes:

- `PhotoFrame(width, height)` ka daam border ke har centimetre ke `3` rupaye, aur cutting ke `20` alag. Border `2 * (width + height)` hai. Uske naye size hamesha `PhotoFrame` hote hain, dono sides barabar hon tab bhi.
- `SquareFrame(side)` ka daam border ke har centimetre ke `3` rupaye hai, cutting ka kuch nahi. Maanga hua size `side` ke barabar ho to naya frame phir `SquareFrame` hai. Warna wo `PhotoFrame` hai.

Tumhare hisse mein purana code hai: `SquareFrame`, `PhotoFrame` ka child hai aur dono sides saath badalta hai. Ab program photo ke hisaab se frame fit karta hai. Wo pehle width maangta hai, phir height, aur frame us size ka na ho to `broken` print karta hai.

Python mein methods ke naam `with_width` aur `with_height` hain.
