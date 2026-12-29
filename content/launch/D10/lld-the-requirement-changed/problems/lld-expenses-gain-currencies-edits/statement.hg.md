**Chalte hue `ExpenseBook` ko badhao taaki wo videshi paisa le aur purane kharche sudhaare ja sakein**, aur uski rates ki table `RateTable` likho. Tumhare editor ka code rupayon ke kharche pehle se baantta hai.

Jo aaj chalta hai aur waisa hi rehna chahiye:

- `ExpenseBook(people, rates)`: `people` naamon ki list hai.
- Har kharcha poore rupayon mein barabar bantta hai. Bache hue rupaye `sharers` ke pehle naamon ko ek ek milte hain, diye hue kram mein.
- Kisi ka balance hai jo usne diya, minus uske saare hisse.

Jo naya hai:

- `Rates` interface diya hua hai. `rateOn(currency, day)` us din ek unit ke rupaye deta hai, ya `0` jab rate pata na ho.
- `RateTable()` ek `Rates` hai. `setRate(currency, day, rate)` `day` se rate lagata hai, us agle din tak jiska apna rate ho. Wahi din dobara aaye to rate badal jaata hai. `inr` ka jawab hamesha `1` hai.
- `add(id, day, payer, amount, currency, sharers)` `false` deta hai jab id kabhi bhi istemal hui ho, hataye gaye kharche ki bhi, ya jab `day` ka rate `0` ho.
- `edit(id, day, amount, sharers)` kharche ko naya din, amount aur sharers deta hai. Payer aur currency wahi rehte hain. `false` deta hai jab aisa kharcha na ho, hata diya gaya ho, ya naye din ka rate `0` ho.
- `remove(id)` `false` deta hai jab aisa kharcha na ho ya pehle hi hata ho.
- `balances(day)` `people` ke kram mein balances deta hai, un kharchon ko ginkar jinka din `day` ya usse pehle hai. Kharche ki keemat hai amount guna **uske apne din** ka rate, jaisa `rates` abhi batata hai: baad mein sudhara rate turant ginta hai.
- `history(id)` kharche ke saare amounts deta hai, sabse purana pehle, aur hataye jaane par aakhir mein `0`. Anjaan id ke liye list khaali hai.

Refuse hui call kuch nahi badalti. Program har call ke baad apni sharers ki list ulti kar deta hai. Uske paas apna ek `Rates` bhi hai, `FeeRates`.

Python mein methods ke naam `rate_on` aur `set_rate` hain.
