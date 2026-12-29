`map<string, int> book` par chaar functions likho; isme har bachche ke coupons hain. **Naam book mein tabhi tak rahe jab bachche ke paas kam se kam ek coupon ho.**

- `int give(map<string, int>& book, const string& name, int k)`: bachche ko `k` aur coupons. Naya number return karo.
- `int spend(map<string, int>& book, const string& name, int k)`: bachcha `k` coupons use karta hai; bache hue return karo. `k` se kam hon to kuch mat badlo aur `-1` do.
- `int held(map<string, int>& book, const string& name)`: coupons ki ginti, ya book mein na ho to `0`.
- `bool passCoupons(map<string, int>& book, const string& from, const string& to, int k)`: `from` `k` coupons `to` ko deta hai. `from` ke paas `k` se kam hon to kuch mat badlo aur `false` do. `from` aur `to` same bachcha ho sakta hai.

`main` likha hua hai. Har request ke baad wo tumhara answer aur `book.size()` print karta hai, to galat naam pakda jaata hai.
