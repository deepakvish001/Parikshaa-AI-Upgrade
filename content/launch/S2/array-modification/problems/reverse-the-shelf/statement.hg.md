`t` shelves me se har ek ke liye **values ka order ulta karo aur naya order print karo.**

Values boxes ke price labels hain, left se right.

Function `reverseShelf(a)` likho. Ise array `a` milta hai aur ye use **in place** badalta hai: `a[0]` ko aakhri box se swap karo, `a[1]` ko aakhri se doosre se, aur andar ki taraf chalo jab tak dono indexes mil na jaayein. Doosra array use mat karo. Kuch return nahi karta. Aas-paas ka program har shelf ke liye tumhara function call karta hai aur call ke baad array ek line me single spaces ke saath print karta hai.

Shelf par hamesha kam se kam 1 box hota hai. 2 boxes ki price same ho sakti hai, to har price print karo, repeat bhi.
