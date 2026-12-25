School bus mein seats ki `r` rows hain, aur rows ki lambai barabar nahi hai (kisi row mein ek bhi seat na ho, ye bhi ho sakta hai). Har seat mein us bachche ke tiffin boxes ki ginti hai, khaali ho to `0`. Program har row ka ek pointer `rows` mein aur uski seats ki ginti `len` mein rakhta hai. Rows memory mein kahin bhi ho sakti hain, ek ke baad ek nahi.

Seats pehli row se row-by-row, `1` se gini jaati hain: pehle row 1 ki saari seats, phir row 2 ki, aur aage.

**Ye do functions likho.**
- `int *kth_seat(int *rows[], const int len[], int r, int k)` is ginti mein seat number `k` ka address deta hai, ya `NULL` agar bus mein `k` se kam seats hain.
- `int column_total(int *rows[], const int len[], int r, int c)` un sab rows ki seat number `c` (`1` se) ka jod deta hai jinme kam se kam `c` seats hain.

Program inhe call karta hai, tumhare address se likhta hai, aur print karta hai.
