**`seatReport(seats)` likho**, jo bus seats ke sparse array ki report de.

Trip `seats = new Array(n)` se shuru hoti hai: length `n`, kuch rakha nahi. Passenger seat leta hai to us index par fare rakha jaata hai (pass wale ka fare `0` hai). Passenger utarta hai to wahan `undefined` rakha jaata hai. Isliye use hui aur ab khali seat, us seat jaisi **nahi** hai jise kisi ne kabhi use nahi kiya.

Ye ek object `{ never, vacated, riding, money }` return karta hai:
- `never`: un seat numbers (`1` se gine hue) ka array jo kabhi use nahi hui, badhte order mein
- `vacated`: kitni seats use hui thi aur ab khali hain
- `riding`: kitni seats par abhi passenger hai
- `money`: un passengers ke fares ka sum

`seats` ko mat badlo.
