Ek library har book `limit` dinon ke liye deti hai. `days[i]` batata hai ki book `i` kitne dinon se bahar hai (books 1 se numbered hain). Book **overdue** tab hai jab wo `limit` se **zyada** din bahar rahi ho, aur uska fine har extra din ke `rate` rupaye hai.

**Function `overdue(days, limit, rate)` likho** jo do 1-D integer arrays `(books, fines)` return kare:

- `books`: overdue books ke numbers, badhte order mein;
- `fines`: **har** book ki ek value, uska fine, ya `0` agar wo overdue nahi hai.

`days` ka dtype `int64` hai aur use badalna nahi hai.
