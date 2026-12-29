**Function `memoize(fn)` likho.** Ye ek naya function `memo` lautata hai. Call `memo(a, b)` ko `fn(memo, a, b)` lautana hai, par har pair `(a, b)` ke liye `fn` **sirf ek baar** chal sakta hai. Usi pair ki agli calls saved answer lautati hain, tab bhi jab wo answer `0` ho. `memoize` se bane har function ki **apni** yaaddasht hoti hai.

Diya hua function pehle se likha hai, `ways(self, balls, runs)` ke roop mein, aur chhota case chahiye to wo `self(...)` call karta hai. Wo modulo `1000000007` mein ginta hai ki batter ki fixed shot list se `balls` balls mein theek `runs` runs kitne tareekon se bante hain (order matter karta hai). Bina yaaddasht ke ye bahut slow hai.

Program dono batters ke liye ek-ek memo banata hai. Har sawaal par wo answer print karta hai aur ye bhi ki use nikaalte waqt `fn` kitni baar chala.
