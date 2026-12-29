**Class `PriceBook` likho**, constructor `PriceBook(int n, Loader& loader)` aur method `int price(int shop)` ke saath, dukaanein `0` se `n - 1`. Load karna slow hai, isliye price **tabhi** load hota hai **jab pehli baar koi poochhe**, phir yaad rakha jaata hai. Kai threads ek hi pal mein poochh sakte hain.

- `loader.load(shop)` price deta hai. Ek `PriceBook` mein har dukaan ke liye wo **zyada se zyada ek baar** safal ho.
- `load` `std::runtime_error` throw kar sakta hai. Us caller ko `price` se wahi exception milta hai, kuch yaad nahi rakha jaata, aur baad wala ya wait karta caller `load` phir try karta hai.
- Baaki har caller ko loaded price milta hai.

Naya din naya `PriceBook` banata hai, khaali. Baaki program likha hua hai.
