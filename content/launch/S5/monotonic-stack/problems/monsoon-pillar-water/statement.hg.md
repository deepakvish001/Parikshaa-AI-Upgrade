Ratnagiri ke Govt. Higher Secondary School ke peeche purani deewar ke saath `n` eent ke pillars ki ek row khadi hai. Pillars ek doosre ko chhoote hain, har ek 1 unit chauda hai, aur pillar `i` ki height `h[i]` units hai (height `0` matlab bas zameen).

Monsoon me baarish pillars ke beech har gaddha bhar deti hai. Kisi pillar ke upar paani tabhi rukta hai jab uske **left me kahin aur right me kahin ek lamba pillar** ho: pillar `i` ke upar paani ka level hai

`min(tallest pillar on the left, tallest pillar on the right) - h[i]`,

dono taraf pillar `i` ko bhi ginte hue, to level kabhi negative nahi hota. Dono siron par paani beh jaata hai.

Jaise, row `3 0 2 0 4 1` `3 + 1 + 3 = 7` units rokti hai: dono `0` ke upar paani `3` tak (left wall) chadhta hai, aur `2` ke upar 1 unit.

**Har row ke liye ruke hue paani ke kul units print karo.**

Ek function `trappedWater(h)` likho (Python aur C me: `trapped_water`). Paani ko **stack se flat layers me** bharo: har pillar se left aur right scan karna `10^5` pillars ke liye bahut slow hai. Kul `2^31` paar kar sakta hai: 64-bit number lo.
