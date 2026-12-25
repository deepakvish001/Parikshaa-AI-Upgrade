Ek tyohaar wale light board me 30 bulb ek line me hain, number 0 se 29. `n` switches hain. Switch `i` kuch bulbs se juda hai, jo ek number `x[i]` se likha hai: switch bulb `b` se juda ho to `x[i]` ka bit `b` 1 hota hai. Switch dabane se uska har bulb **palat** jaata hai: band wala jal jaata hai, aur jala hua band ho jaata hai.

Shuru me saare bulb band hain. Tum switches ka koi bhi set chuno, khaali bhi chalega, aur har chune hue switch ko ek baar dabao. Board ki **reading** un bulbs `b` ke `2^b` ka jod hai jo jale hue hain.

**Switches ke saare `2^n` sets ke liye reading ka square jodo**, modulo `1000000007`. Ek jaisi wiring wale do switch phir bhi alag switch hain.

Function `sumSquares(x)` likho (Python aur C me: `sum_squares`) jo ye jod lautaye.
