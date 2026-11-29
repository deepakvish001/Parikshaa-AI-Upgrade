**Task: origin se doori ke hisaab se points.** n (1 ≤ n ≤ 2 · 10^5) padho, phir n points, har line me 1, 2 integers x aur y ki tarah, jahan |x|, |y| ≤ 10^9. Points ko print karo, har line me 1, `x y` ki tarah, (0, 0) se unki squared distance x² + y² ke kram me. Barabari par chhota x pehle; x bhi barabar ho to chhota y. Dohraaye gaye points sab print hote hain.

Points (3, 4), (−1, 0), (0, −5) aur (2, 2) ke liye squared distances 25, 1, 25 aur 8 hain. To kram hai (−1, 0), (2, 2), (0, −5), (3, 4): 25 wale 2 points barabar hain, aur x = 0, x = 3 se pehle aata hai.

Ise apne `Point` type se banao: ek `dist2()` method, aur C++ me `operator<` ya Java me `Comparable<Point>`. Starter points padhta aur print karta hai par sort nahi karta.

Yahan 2 jaal hain. x² + y² 2 · 10^18 tak pahunch sakta hai, `int` se bahut aage, to coordinates aur distance 64-bit hone chahiye (`long long` ya `long`). Aur tulna `Long.compare` se karo, 2 distances ko ghata kar nahi.
