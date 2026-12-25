Gopal sabzi ka thela junction `1` se junction `n` tak pahadi sadkon par le jaata hai. Sadkein dono taraf use ho sakti hain.

Aage ka pahiya jaam hai, isliye thela **sirf clockwise** ghoom sakta hai, apni jagah par. Directions `0` se `359999` tak ke numbers hain (degree ke hazarve hisse, clockwise badhte hue), aur ek unit clockwise ghumne me 1 second lagta hai. Direction `x` se direction `y` tak ghumne me `(y − x) mod 360000` seconds lagte hain.

`u` se `v` wali road `len` seconds leti hai. Wo `u` se direction `a` me nikalti hai, aur `v` se (`u` ki taraf) direction `b` me nikalti hai. `u` par road me ghusne ke liye thele ka muh `a` par hona chahiye. `v` par nikalte waqt uska muh `b` ke ulte hota hai, yaani `(b + 180000) mod 360000`. Ek road ki dono directions independent hain, kyunki pahadi sadkein mudti hain. Road ko `v` se `u` use karne par bhi yahi niyam hain.

Junction `1` par shuru me thele ka muh kisi bhi taraf ho sakta hai. Junction `n` par direction matter nahi karti.

**Junction n tak pahunchne ke sabse kam seconds nikalo**, ya `-1` agar pahunch hi nahi sakte.

Function `quickestCart(n, roads)` likho (Python aur C me: `quickest_cart`) jo ye time lautaye.
