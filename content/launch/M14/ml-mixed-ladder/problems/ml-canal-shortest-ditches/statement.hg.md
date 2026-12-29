Kai kheton ke liye canal (ek line segment) tak sabse chhoti seedhi naali nikaalo.

**`shortest_ditches(a, b, farms)` likho.** `a`, `b` float arrays `(2,)` canal ke sire; `farms` `(n, 2)`, har row ek khet, pehle x phir y. Naali canal par kahin bhi mil sakti hai, siron samet, unke aage nahi. Lambai aam $\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$ hai.

**Do cheezein return karo:**

- `(n, 2)` array: har khet ke liye, usi order mein, wo point jahan naali canal se milti hai;
- saari naaliyon ki kul lambai.

`a` aur `b` same hon to canal sirf ek point hai aur har naali wahin jaati hai. Canal par wale khet ki lambai 0. Sabse chhoti naali hamesha theek ek hoti hai. Inputs ko mat badalna.
