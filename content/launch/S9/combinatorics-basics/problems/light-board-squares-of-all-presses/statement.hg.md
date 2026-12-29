**Switches ke saare `2^n` sets ke liye board ki reading ka square jodo, modulo `1000000007`.**

- Board me 30 bulb hain, number 0 se 29. Shuru me saare band hain.
- Switch `i` kuch bulbs se juda hai, jo number `x[i]` se likha hai: switch bulb `b` se juda ho to `x[i]` ka bit `b` 1 hota hai.
- Switch dabane se uska har bulb **palat** jaata hai.
- Switches ka koi bhi set chuno, khaali bhi chalega, aur har chune switch ko ek baar dabao.
- **Reading** jale hue bulbs `b` ke `2^b` ka jod hai.
- Ek jaisi wiring wale do switch phir bhi alag switch hain.

Function `sumSquares(x)` likho (Python aur C me: `sum_squares`) jo ye jod lautaye.
