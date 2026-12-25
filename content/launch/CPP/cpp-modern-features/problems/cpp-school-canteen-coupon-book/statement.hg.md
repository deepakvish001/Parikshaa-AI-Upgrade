School canteen `map<string, int> book` rakhti hai: har bachche ke paas kitne coupons hain. **Naam book mein tabhi tak rehta hai jab tak bachche ke paas kam se kam ek coupon ho.**

**Chaar functions likho.**

- `int give(map<string, int>& book, const string& name, int k)`: bachche ko `k` coupons aur milte hain. Nayi ginti return karo.
- `int spend(map<string, int>& book, const string& name, int k)`: bachcha `k` coupons use karta hai aur tum bache hue return karte ho. Agar `k` se kam hain, to kuch mat badlo aur `-1` do.
- `int held(map<string, int>& book, const string& name)`: coupons ki ginti do, ya book mein na ho to `0`.
- `bool passCoupons(map<string, int>& book, const string& from, const string& to, int k)`: `from` `k` coupons `to` ko deta hai. Agar `from` ke paas `k` se kam hain, to kuch mat badlo aur `false` do. `from` aur `to` ek hi bachcha ho sakta hai.

`main` likha hua hai. Har request ke baad wo tumhara jawab aur `book.size()` print karta hai, to jo naam nahi hona chahiye wo dikh jaata hai.
