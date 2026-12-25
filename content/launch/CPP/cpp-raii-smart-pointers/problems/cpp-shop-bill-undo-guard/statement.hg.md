Ek dukaan mein `n` tarah ke items hain, aur item `i` ke `stock[i]` pieces. Bill ek ek line karke shelf se items uthata hai. **Agar bill bina pay hue khatam ho, to uska har uthaya piece wapas jaana chahiye.**

**Class `Bill` likho.**

- `Bill(std::vector<int>& stock)`: is stock par ek khaali bill.
- `void take(int item, int qty)`: `stock[item]` se `qty` pieces nikaalta hai. Kam hon to `std::runtime_error` throw karta hai aur kuch nahi badalta.
- `void pay()`: ab tak uthaya sab uthaya hi rehta hai.
- `Bill` bina `pay()` ke destroy ho, to uske pieces stock mein wapas aate hain.

Ek saath do bills khule ho sakte hain. Class ke aas paas ka program bills padhta hai; bill exception se bhi khatam ho sakta hai, `take` se ya program se.
