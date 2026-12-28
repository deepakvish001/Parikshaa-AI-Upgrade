Surat ke ek cooperative bank ke paas ek purana fraud model hai. Wo har transfer ko raw **points** deta hai, aur zyada points ka matlab zyada khatra hai bhi, par 600 points apne aap mein koi chance nahi hai. Bank ko aisi table chahiye jo points ko fraud ke chance mein badle.

Uske paas $n$ purane transfer hain. Transfer $i$ ke points $x_i$ hain, weight $w_i$ (ye row kitne ek jaise transfer ke liye hai) aur $y_i$, jo fraud par 1 aur sahi par 0 hai. Table data ke har points value ko ek chance $g(x)$ deti hai, do niyam ke saath:

- barabar points wali rows ko ek hi chance milta hai;
- points badhne par $g$ **kabhi nahi girta**.

Aisi saari tables mein se wo lo jiska weighted Brier score sabse kam ho. Aisi table bilkul ek hi hai.

$$B = \frac{\sum_i w_i \, (g(x_i) - y_i)^2}{\sum_i w_i}$$

Naye transfer ke points $q$ hon to use data ke us **sabse bade points value ka chance milta hai jo** $q$ **se zyada nahi hai**. Agar $q$ un sabse chhota ho, to use sabse chhote points value ka chance milta hai.

**`never_falling_map(points, fraud, weight, queries)` likho.** Chaaron 1-D integer arrays hain, aur rows kisi khaas kram mein nahi hain. Teen cheezein return karo: sabse kam $B$, table mein kitne **alag** chances hain, aur `queries` ke chances ka array, unhi ke kram mein. Inputs ko mat badalna. Ek case mein 40,000 purane transfer ho sakte hain, aur lagbhag utne hi alag points values.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
