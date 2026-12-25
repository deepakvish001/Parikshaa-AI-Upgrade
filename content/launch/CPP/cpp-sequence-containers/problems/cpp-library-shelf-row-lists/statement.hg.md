Ek school library mein `n` shelves hain, number `1` se `n`. Har shelf book codes ki ek row hai, left se right, aur har row ki apni lambai ho sakti hai. Shuru mein saari shelves khali hain.

`vector<vector<int>>& shelves` par **ye chaar functions likho** (shelf `r` matlab `shelves[r - 1]`):

- `void shelve(shelves, r, code)`: book ko shelf `r` ke right end par rakho.
- `void takeLast(shelves, r)`: shelf `r` ki sabse right wali book hatao. Shelf khali ho to kuch mat karo.
- `int bookAt(shelves, r, c)`: shelf `r` ki jagah `c` ka code, ginti `1` se, ya `-1` agar aisi jagah nahi hai.
- `void shiftShelf(shelves, a, b)`: shelf `a` ki saari books shelf `b` ke right end par le jao, usi order mein. Shelf `a` khali ho jaati hai. Agar `a` aur `b` barabar hain to kuch nahi badalta.

In ke aas paas ka program likha hua hai. Wo shelves banata hai, tumhare functions call karta hai aur print karta hai.
