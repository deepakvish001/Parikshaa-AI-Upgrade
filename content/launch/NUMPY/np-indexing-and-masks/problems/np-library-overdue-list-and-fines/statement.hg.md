**Function `overdue(days, limit, rate)` likho** jo do 1-D integer arrays `(books, fines)` return kare:

- `books`: overdue books ke numbers, badhte order me;
- `fines`: **har** book ki ek value, uska fine, ya overdue na ho to `0`.

`days[i]` batata hai book `i` kitne dino se bahar hai (books 1 se numbered). Book **overdue** tab hai jab wo `limit` se **zyada** din bahar rahi ho, aur fine har extra din ke `rate` rupaye hai. `days` ka dtype `int64` hai aur use badalna nahi.
