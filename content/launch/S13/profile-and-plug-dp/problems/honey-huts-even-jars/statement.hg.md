Pahaadon me ek honey farm hai jisme `m` huts ki `n` rows hain. Hut `(i, j)` me `jars[i][j]` bhare hue jars hain. Jars sirf **jodiyon** me bikte hain.

Farida un huts ke beech road bana sakti hai jo row me ya column me side by side hain. Har road ka apna daam hai, aur kuch jagah dhalaan itni tez hai ki road ban hi nahi sakti. Do huts ek hi **group** me hain jab tum bani hui roads par ek se doosri tak ja sakte ho. Bina road wali hut apne aap me ek group hai. Group ke andar jars kahin bhi le jaaye ja sakte hain, isliye group sab kuch bech sakta hai jab uske jars ki kul ginti even ho.

**Roads ka sabse kam total daam batao jisse har group me jars ki ginti even ho.** Agar ye ho hi nahi sakta, to jawab `-1` hai.

Function `roadCost(n, m, jars, right, down)` likho (Python aur C me: `road_cost`) jo ye daam lautaye. `right[i][j]` huts `(i, j)` aur `(i, j + 1)` ke beech ki road ka daam hai, `down[i][j]` huts `(i, j)` aur `(i + 1, j)` ke beech ki road ka daam hai, aur `-1` matlab ye road nahi ban sakti.
