Mess ka cook din ke prices board par likhta hai, **aakhri item sabse pehle**. Items ki ginti roz badalti hai, isliye board zaroorat par banta hai aur raat ko hata diya jaata hai.

**Do functions likho.**

- `int *make_board(const int *price, int n)` `take` se `n` integers ka block maangta hai, usme prices ulte order mein bharta hai aur use return karta hai. `n = 0` par wo `NULL` return karta hai.
- `void close_board(int *board)` block ko `give_back` se wapas karta hai.

`take(bytes)` aur `give_back(p)` pehle se likhe hain. Wo `malloc` aur `free` jaise chalte hain, aur ginte hain ki tumhare paas kitne blocks abhi bhi hain. **Sirf inhi do ko use karo.** `take(0)` `NULL` deta hai.

Program roz tumhare functions call karta hai aur board aur ginti print karta hai.
