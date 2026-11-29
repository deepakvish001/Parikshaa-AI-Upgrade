Ananya apne shehar par school project bana rahi hai. Wo shehar ko ek square map ki tarah banati hai jisme blocks ki `n` rows aur `n` columns hain. Har block me wo likhti hai ki uski dukaanon ne is saal kitna paisa **kamaya**. Ghaata negative number ki tarah likha jaata hai.

Do seedhi sadkein map ko kone se kone tak paar karti hain. **Main sadak** upar-baayen block se neeche-daayen block tak jaati hai: ye `g[0][0]`, `g[1][1]`, ..., `g[n - 1][n - 1]` se guzarti hai. **Doosri sadak** upar-daayen block se neeche-baayen block tak jaati hai: ye `g[0][n - 1]`, `g[1][n - 2]`, ..., `g[n - 1][0]` se guzarti hai.

Teacher poochhti hain: **dono sadkein ek doosre se kitni door hain?** Main sadak ke blocks jodo. Doosri sadak ke blocks jodo. Dono sums ka fark bina sign ke print karo.

Function `diagonalDifference(g)` likho. Ise square grid `g` milta hai, aur ye wahi number lautata hai. Baaki program input padhta hai aur tumhara function jo lautata hai wo print karta hai.

Jab `n` odd ho, beech ka block dono sadkon par hota hai; use dono sums me gino. Ek sum 2.5·10^11 tak bada ho sakta hai, isliye wo 32-bit `int` me nahi aata.
