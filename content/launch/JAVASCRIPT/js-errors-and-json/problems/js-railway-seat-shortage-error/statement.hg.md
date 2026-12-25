Railway counter coach ke hisaab se seats book karta hai. Jab coach mein seats kam hon, clerk ko jaanna hota hai ki **kitni** seats kam hain, isliye saada `Error` kaafi nahi.

**Class `SeatError` aur do functions likho.**

- `class SeatError extends Error`. `new SeatError(coach, short)` ka `name` `"SeatError"` hai, `message` `"coach C is short by S"` hai, aur usme fields `coach` aur `short` hain.
- `reserve(chart, coach, n)`: khaali seats `chart.free(coach)` se poochho. Agar `n` usse zyada hai to kam seats ki ginti ke saath `SeatError` throw karo. Warna `chart.take(coach, n)` call karo aur `"booked N"` return karo.
- `request(chart, coach, n)`: jo `reserve` return kare wahi return karo. Agar wo `SeatError` throw kare to `"waitlist S"` return karo, jahan `S` kam seats ki ginti hai. **Koi aur error caller tak jaana chahiye.**

Chart likha hua hai: jo coach hai hi nahi uske liye `chart.free` `RangeError` throw karta hai. Kind `1` ki booking `reserve` call karti hai, kind `2` `request`.
