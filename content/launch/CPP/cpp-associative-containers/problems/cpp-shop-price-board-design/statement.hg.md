Gaon ki mandi mein kai dukaanein ek item ka apna daam ek board par likhti hain. Do dukaanein ek hi item ka same daam maang sakti hain; wo do alag offers hain.

**Class `PriceBoard` likho** in functions ke saath:

- `void post(const string& item, int price)` ek offer jodta hai.
- `bool withdraw(const string& item, int price)` us daam ka **ek** offer hata kar `true` return karta hai, ya koi na ho to `false`.
- `pair<int, int> range(const string& item)` sabse kam aur sabse zyada daam deta hai, ya offer na ho to `{-1, -1}`.
- `int within(const string& item, int budget)` sabse ooncha daam deta hai jo `budget` se **zyada na** ho, ya har offer mehenga ho ya koi offer na ho to `-1`.
- `int items()` batata hai ki kitne items ka kam se kam ek offer hai.

Poochne ya withdraw karne se koi item kabhi jud nahi sakta. Class ke aas paas ka program likha hua hai.
