Ek shop ek baar mein ek item ka bill banati hai. Class `Bill` pehle se likhi hai: wo price aur quantity apne paas private rakhti hai, aur `total()` har poore 10 pieces par ek piece free deta hai. Gift bill wahi bill hai, bas wrapping ka charge saath mein.

**Class `GiftBill` ko `Bill` ke child ke roop mein likho.**

- `GiftBill(int price, int qty, int wrap)` bill wala hissa `price` aur `qty` se banata hai.
- `total()` normal total plus `wrap` hai, poore bill par ek hi baar.
- `summary()` normal summary ke baad ` gift` hai.

Class ke aas paas ka program bills padhta hai, har summary aur total print karta hai, phir din ka jod.
