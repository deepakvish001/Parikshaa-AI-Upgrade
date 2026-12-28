Sports day par relay mein daudne ka order kismat se tay hota hai. `n` runners line mein jagah 0 se `n - 1` tak khade hain, har ek ki shirt par ek number hai. Hum unhe swap karke milate hain, aur **aakhri jagah sabse pehle** tay karte hain.

$i = n-1$ ke liye, phir $n-2$, aur aise hi 1 tak:

1. List se agla random number $u$ lo. Wo 0 ya usse zyada aur 1 se kam hai.
2. 0 se 1 tak ki doori ko $i+1$ barabar parts mein kaato, number 0 se $i$: har us jagah ke liye ek part jo abhi tay nahi hui. $j$ us part ka number hai jisme $u$ aata hai. Theek border wala $u$ us part ka hai jo wahan se shuru hota hai.
3. Jagah $i$ aur $j$ ke runners swap hote hain. Agar $j = i$ ho, to koi nahi hilta. Ab jagah $i$ tay ho gayi aur phir kabhi nahi badalti.

**`relay_order(shirts, u)` likho.** `shirts` poore numbers ka 1-D array hai, shuru ki line. `u` 1-D float array hai jisme `n - 1` random numbers hain: pehla jagah `n - 1` ke liye, aakhri jagah 1 ke liye. Final order ke shirt numbers ka **naya** array return karo. `shirts` ya `u` ko mat badalna. Ek hi runner ho to `u` khaali hai aur line waisi hi rehti hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai. Wo ye bhi dekhta hai ki `shirts` badla nahi.
