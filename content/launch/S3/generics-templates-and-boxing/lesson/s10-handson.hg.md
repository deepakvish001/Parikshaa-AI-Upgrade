**Task: apne Pair ke saath score board.** n (1 ≤ n ≤ 2 · 10^5) padho, phir n lines `name score`: 1 se 10 chhote angrezi aksharon ka naam aur 0 se 10^9 tak ka score. Lines ko score ke hisaab se, bade se chhote, aur barabar scores ko naam se, A se Z, sort karke print karo. Dohraayi gayi lines rakho.

ravi 72, asha 91, dev 91 aur meera 85 ke liye jawab hai asha 91, dev 91, meera 85, ravi 72: asha aur dev 91 par barabar hain, to naam faisla karte hain.

Har line **apne** generic `Pair<A, B>` me rakho, `std::pair` me nahi. Starter padhta aur print karta hai, par sort nahi karta.

Java ka jaal: `second` ek `Integer` hai, to `a.second == b.second` objects ki tulna karta hai. Ye 91 (cached) ke liye chalta hai aur 1000 ke liye fail hota hai. `Integer.compare(b.second, a.second)` use karo, aur naamon ki tulna sirf tab karo jab wo 0 lautaye.
