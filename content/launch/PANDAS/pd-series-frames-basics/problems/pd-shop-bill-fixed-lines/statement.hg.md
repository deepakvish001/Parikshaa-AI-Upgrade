Ek kirana shop ke paas ek customer ka bill table `df` mein hai, jiske columns `item`, `qty` (poora number) aur `price` (ek piece ke rupaye) hain. Printer ko bilkul tay lines chahiye.

**`bill(df)` likho** jo strings ki list return kare:
1. pehle header `item,qty,price,amount`,
2. phir table ke order mein har row ki ek line: item, quantity poore number mein, price aur amount (`qty × price`), dono **theek do decimals** ke saath,
3. aakhir mein line `TOTAL,Q,,A`, jahan `Q` quantities ka jod hai aur `A` amounts ka jod do decimals mein. Price wali jagah khaali rehti hai.

Commas ke aas paas space nahi. Quantity `0` ho sakti hai; uski line phir bhi print hoti hai.
