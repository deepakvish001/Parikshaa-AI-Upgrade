Ek cricket academy har player ka `struct Player { int id; int runs; };` rakhti hai, `id` se chhote se bade tak sorted array mein. Id koi bhi `int` ho sakti hai, negative bhi.

**`const struct Player *findPlayer(const struct Player *team, int n, int id)` likho.** Ye us `id` wale player ka pointer lautata hai, ya `NULL` jab aisa koi nahi. Apne comparator ke saath `bsearch` use karo: uska pehla argument chahi gayi `id` (ek `int`) ka address hai, doosra ek `Player` ka address.

Aas paas ka program players ko sort karta hai, tumhara function `q` baar poochta hai aur runs aur sorted array mein player ki jagah print karta hai.
