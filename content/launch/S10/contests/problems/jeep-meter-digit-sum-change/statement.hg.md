Ek safari jeep me ek distance meter hai jo kilometre ki poori ginti dikhata hai. Meter kabhi ghoom kar zero nahi hota: use jitne digits chahiye utne ban jaate hain, aur aage zero nahi dikhte. Har safari theek `D` kilometre ki hoti hai.

Jab safari meter par `x` hone par shuru hoti hai, to wo **special** hai agar `x + D` ke digits ka sum minus `x` ke digits ka sum theek `T` ho. Jaise `x = 8` aur `D = 5` par badlaav `(1 + 3) - 8 = -4` hai.

Tumhe `t` cases milte hain. Har case me **`L ≤ x ≤ R` wale un integers `x` ko gino jinke liye safari special hai.**

Function `countReadings(L, R, D, T)` likho (Python aur C me: `count_readings`) jo ginti lautaye.
