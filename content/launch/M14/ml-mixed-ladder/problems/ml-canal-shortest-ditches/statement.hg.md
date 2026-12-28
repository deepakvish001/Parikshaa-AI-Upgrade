Ek seedhi nahar point `a` se point `b` tak jaati hai aur dono par khatam ho jaati hai. Uske aas paas khet hain. Har khet nahar tak ek seedhi naali khodta hai, aur har naali jitni ho sake utni chhoti honi chahiye. Naali nahar se kahin bhi mil sakti hai, dono siron par bhi, par unke aage nahi.

**`shortest_ditches(a, b, farms)` likho.** `a` aur `b` shape `(2,)` ke float arrays hain. `farms` ka shape `(n, 2)` hai, har row mein ek khet, pehle x phir y. Do cheezein return karo:

- shape `(n, 2)` ka array: har khet ke liye, usi kram mein, wo point jahan uski naali nahar se milti hai;
- ek number: saari naaliyon ki kul lambai.

$(x_1, y_1)$ se $(x_2, y_2)$ tak ki lambai wahi aam $\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$ hai. Agar `a` aur `b` ek hi point hain, to nahar bas ek kuan hai aur har naali wahin jaati hai. Jo khet nahar par hi hai, uski naali ki lambai 0 hai. Sabse chhoti naali hamesha ek hi hoti hai.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
