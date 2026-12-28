Ek darzi ke paas purani notebook hai. Har kurte ke liye usme customer ka ek number $x$ aur laga hua kapda $y$ likha hai. Use ek seedhi line chahiye jo $x$ se kapda bataye:

$$\hat y = \text{height} + \text{slope} \cdot x$$

Koi line saare points se nahi guzarti. Ek point ka **miss** $y - \hat y$ hai. Sabse achhi line wo hai jiske misses ke squares ka sum sabse chhota ho:

$$L(\text{slope}, \text{height}) = \sum_{i=1}^{n} (y_i - \text{height} - \text{slope} \cdot x_i)^2$$

Pehle kaagaz par nikaalo: sabse achhi line par na slope ka chhota badlaav $L$ ko ghata sakta hai, na height ka. Isse do unknowns ki do equations milti hain, aur unka hal chhota sa hai.

**`cloth_line(x, y)` likho.** `x` aur `y` ek hi lambai `n` ke 1-D float arrays hain. `slope` aur `height` return karo. Agar **`x` ki saari values barabar hon**, to kai lines ek jaisi achhi hain; tab flat line return karo: slope `0` aur uske liye sabse achhi height.

Numbers $x$ bade aur paas paas ho sakte hain, jaise 100000.1, 100000.2 aur 100000.4. Tumhare formula ke digits wahan bhi bachne chahiye.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
