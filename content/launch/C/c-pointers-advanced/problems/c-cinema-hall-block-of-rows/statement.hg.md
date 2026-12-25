Ek cinema hall mein `rows` rows hain, har ek mein `8` seats (program mein `COLS`). Har seat ka ek score hai, kharab seat ka score negative hota hai. Hall ek 2-D array `int hall[rows][COLS]` hai, isliye function ko diya gaya `hall` ek **row ka pointer** hai, type `int (*)[COLS]`.

**Do functions likho.**

`int (*best_block(int (*hall)[COLS], int rows, int h, int left, int w))[COLS]`
Block matlab `h` lagataar rows, aur unke sirf columns `left` se `left + w - 1` (0 se ginti). **Sabse bade total score wale block ki pehli row ka pointer return karo.** Agar kai blocks ka total sabse bada ho, to row 0 ke sabse paas wala return karo.

`long long picked_sum(int **picked, int h, int left, int w)`
School booking ke liye rows haath se chuni jaati hain. `picked[0]` se `picked[h - 1]` chuni hui rows ki pehli seats ke pointers hain, kisi bhi order mein, aur ek row do baar bhi ho sakti hai. In `h` entries ke columns `left` se `left + w - 1` ka total score return karo.

Functions ke aas paas ka program likha hua hai. Wo hall ek baar padhta hai, calls karta hai, aur tumhare block ka row number aur total khud nikalta hai.
