**`RateTable` aur `BillCalculator` classes likho**, taaki calculator us tax table ke saath kaam kare jo use diya jaaye.

`TaxTable` interface diya hua hai. Usme ek method hai, `rate(category)`: is category ka tax percent mein, ya `-1` jab table use nahi jaanta.

- `RateTable()` ek `TaxTable` hai jo khaali shuru hota hai. `setRate(category, percent)` rate set karta hai, ya purana badal deta hai. `rate(category)` upar jaisa jawab deta hai.
- `BillCalculator(table)` ek khaali bill hai jo is table ko use karta hai:
  - `add(category, price)` bill par ek cheez daalta hai aur `true` deta hai. Agar table us waqt category ko nahi jaanta, to `false` deta hai aur bill waisa hi rehta hai.
  - `tax()` bill ki saari cheezon ka tax deta hai: har ek ke liye `price` × rate / 100, **har cheez par neeche round karke**, phir sabka jod. Rates wo hain jo table **`tax()` call hote waqt** deta hai.
  - `total()` saare prices aur `tax()` ka jod deta hai.

Jo cheez mana ho gayi wo baad mein rate set hone par wapas nahi aati.

Program do calculators banata hai jo baari baari use hote hain. Calculator `1` ko tumhara `RateTable` milta hai. Calculator `2` ko program ka apna table milta hai, `HolidayTable`: wo usi `RateTable` se poochta hai aur aadha rate batata hai, neeche round karke. Isliye calculator na khud table banaye, na ye pooche ki table kis class ka hai.

Python mein method ka naam `set_rate` hai.
