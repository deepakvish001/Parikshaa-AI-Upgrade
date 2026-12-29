Width 1 ke `n` pillars ek row me saate hue khade hain, aur pillar `i` ki height `h[i]` hai (`0` matlab sirf zameen). Baarish se gaddhe bharte hain. Pillar `i` ke upar paani hai

`min(tallest pillar on the left, tallest pillar on the right) - h[i]`,

yaani left aur right ke sabse unche pillars me se chhota, minus pillar ki apni height; pillar `i` ko dono taraf ginte hue, isliye kabhi negative nahi. Siron ka paani beh jaata hai. Jaise `3 0 2 0 4 1` me `3 + 1 + 3 = 7` units rukte hain.

**Har row ke liye ruke paani ke kul units print karo.**

`trappedWater(h)` function likho (Python aur C me: `trapped_water`). Paani **stack se flat layers me** bharo: har pillar se left right scan karna `10^5` pillars par bahut slow hai. Total `2^31` paar kar sakta hai: 64-bit number use karo.
