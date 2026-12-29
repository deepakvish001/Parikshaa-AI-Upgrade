Class `Bill` likho, jo shelf se ek-ek line mein items le aur **bina pay hue khatam ho to har piece wapas rakhe**. `n` kisam ke items hain, item `i` ke `stock[i]` pieces.

- `Bill(std::vector<int>& stock)`: is stock par khaali bill.
- `void take(int item, int qty)`: `stock[item]` se `qty` pieces hatao. Kam hon to `std::runtime_error` throw karo aur kuch mat badlo.
- `void pay()`: ab tak liya hua liya hi rahega.
- `pay()` ke bina destroy hua `Bill` apne pieces stock mein lautata hai.

Do bills ek saath khule ho sakte hain. Bill exception se bhi khatam ho sakta hai, `take` se ya program se.
