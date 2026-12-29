Ek digit code me theek ek digit `?` dikh raha hai. **Sabse chhota digit batao jo code ko valid bana de, aur kitne alag digits aisa kar sakte hain.** Koi digit kaam na kare to jawab `-1` aur `0` hai.

Code is niyam se **valid** hota hai:

- Positions ko **right** end se number karo, `1` se shuru karke.
- Position `3, 6, 9, ...` wale digit ko `3` se multiply karo, phir us product ke digits ek baar jodo (jaise `8` se `24`, jo `2 + 4 = 6` gina jaata hai).
- Baaki har digit apni value hi gina jaata hai.
- Saari gini hui values ka total `10` se divide ho.

Function `fitDigit(code)` likho (Python aur C me: `fit_digit`) jo sabse chhota digit aur ginti lautaye.
