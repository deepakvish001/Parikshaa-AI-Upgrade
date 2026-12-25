Ek courier counter har parcel par lamba digit code print karta hai. Ek label par theek ek digit mit gaya hai aur `?` dikh raha hai.

Code is niyam se **valid** hota hai. Positions ko **right** end se number karo, `1` se shuru karke. Position `3, 6, 9, ...` wale digit ko `3` se multiply karte hain, aur phir us product ke digits ek baar jodte hain (jaise `8` se `24` banta hai, jo `2 + 4 = 6` gina jaata hai). Baaki har digit apni value hi gina jaata hai. Code tab valid hai jab saari gini hui values ka total `10` se divide ho.

**Sabse chhota digit batao jo `?` ki jagah lagkar code ko valid bana de, aur kitne alag digits aisa kar sakte hain.** Koi digit kaam na kare to jawab `-1` aur `0` hai.

Function `fitDigit(code)` likho (Python aur C me: `fit_digit`) jo sabse chhota digit aur ginti lautaye.
