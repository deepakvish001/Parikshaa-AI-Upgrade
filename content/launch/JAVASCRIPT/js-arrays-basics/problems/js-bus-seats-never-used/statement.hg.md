Conductor ki machine trip `seats = new Array(n)` se shuru karti hai: iski length `n` hai aur isme kuch rakha nahi hai. Jab passenger seat leta hai, us seat ke index par fare rakha jaata hai (pass wale ka fare `0` hai). Jab passenger utarta hai, wahan `undefined` rakha jaata hai. Isliye jo seat use hui aur ab khali hai, wo us seat jaisi **nahi** hai jise kisi ne kabhi use nahi kiya.

**`seatReport(seats)` likho.** Ye ek object `{ never, vacated, riding, money }` return karta hai:
- `never`: un seat numbers (`1` se gine hue) ka array jo kabhi use nahi hui, badhte order mein
- `vacated`: kitni seats use hui thi aur ab khali hain
- `riding`: kitni seats par abhi passenger hai
- `money`: un passengers ke fares ka sum

`seats` ko mat badlo.
