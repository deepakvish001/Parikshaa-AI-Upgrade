Ek market app `n` dukaanon ke price dikhata hai. Dukaan ka price laana slow hai, isliye wo **tabhi** laaya jaata hai **jab pehli baar koi poochhe**, aur phir yaad rakha jaata hai. Kai customers, har ek ek thread, ek hi pal mein poochh sakte hain.

**Class `PriceBook` likho**, constructor `PriceBook(int n, Loader& loader)` aur method `int price(int shop)` ke saath, dukaanein `0` se `n - 1`.

- `loader.load(shop)` price return karta hai. Ek `PriceBook` mein har dukaan ke liye wo **zyada se zyada ek baar** safal ho.
- `load` `std::runtime_error` throw kar sakta hai. Us caller ko `price` se wahi exception milta hai, kuch yaad nahi rakha jaata, aur baad wala ya wait kar raha caller `load` phir try karta hai.
- Baaki har caller ko loaded price milta hai.

Naya din naya `PriceBook` banata hai, jo khaali shuru hota hai. Baaki program likha hua hai.
