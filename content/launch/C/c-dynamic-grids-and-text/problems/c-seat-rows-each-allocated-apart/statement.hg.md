`r` rows aur har row mein `c` seats ke liye chaar functions likho, jahan **har row ka apna alag memory block** ho.

Har seat par baithe bachche ka chest number hai, ya `0` agar seat khaali hai.

- `int **make_seats(int r, int c)`: `r` row pointers ka array allocate karo, phir har row ko `c` seats ke saath alag se allocate karo, sab `0`. Array return karo.
- `void swap_rows(int **seats, int c, int a, int b)`: rows `a` aur `b` apni jagah badal lete hain.
- `int row_total(int **seats, int c, int i)`: row `i` ka sum.
- `void free_seats(int **seats, int r)`: pehle har row free karo, phir array.

Inke aas paas ka program likha hua hai. Kisi row ko khaali karne ke liye wo khud us ek row par `free` call karta hai aur uski jagah nayi khaali row rakh deta hai.
