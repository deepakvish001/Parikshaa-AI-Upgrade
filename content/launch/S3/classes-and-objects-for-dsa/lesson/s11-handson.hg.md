**Task: origin se doori ke hisaab se points.** n (1 ≤ n ≤ 2 · 10^5) aur n points `x y` padho, jahan |x|, |y| ≤ 10^9. Unhe print karo, har line me 1, pehle x² + y², phir x, phir y se sort karke. Dohraaye gaye points rakho.

(3, 4), (−1, 0), (0, −5) aur (2, 2) ki squared distances 25, 1, 25 aur 8 hain, to kram hai (−1, 0), (2, 2), (0, −5), (3, 4): 25 wale 2 points barabar hain, aur x = 0, x = 3 se pehle aata hai.

Apna `Point` use karo, `dist2()` aur C++ me `operator<` ya Java me `Comparable<Point>` ke saath. Starter padhta aur print karta hai par sort nahi karta.

2 jaal: x² + y² 2 · 10^18 tak pahunch sakta hai, to 64-bit values (`long long`, `long`) lo; aur tulna `Long.compare` se karo, ghata kar nahi.
