Ek darzi orders ki kitaab rakhta hai. Har **row** ek customer hai aur har **column** ek tarah ka kapda; cell ka number batata hai ki kitne piece order hue. Cutting master ko yahi numbers doosri taraf se chahiye: har kapde ki ek row aur har customer ka ek column.

Agar purani table $B$ hai aur nayi $C$, to har row $i$ aur column $j$ ke liye

$$C_{ji} = B_{ij}$$

Yaani purani table ki row 1 nayi table ka column 1 ban jaati hai. Nayi table ko purani ka **transpose** kehte hain aur $B^{\top}$ likhte hain.

**`turn_over(book)` likho.** `book` whole numbers ka array hai, shape `(m, k)`. Do cheezein return karo: palti hui table, shape `(k, m)`, aur `True` agar wo **wahi table** hai jo `book` hai (shape bhi wahi aur har cell ka number bhi wahi), warna `False`. `book` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
