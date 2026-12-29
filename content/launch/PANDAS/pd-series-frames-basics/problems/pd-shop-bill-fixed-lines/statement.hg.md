Customer ke bill table ko tay text lines me badlo.

`df` ke columns `item`, `qty` (poora number) aur `price` (ek piece ke rupaye) hain.

**`bill(df)` likho** jo **strings ki list return kare**:
1. pehle header `item,qty,price,amount`,
2. phir table ke order me har row ki ek line: item, quantity poore number me, price aur amount (`qty × price`), dono **theek do decimals** ke saath,
3. aakhir me line `TOTAL,Q,,A`, jahan `Q` quantities ka jod hai aur `A` amounts ka jod do decimals me. Price wali jagah khaali rehti hai.

Commas ke aas paas space nahi. Quantity `0` ho sakti hai; uski line phir bhi print hoti hai.
