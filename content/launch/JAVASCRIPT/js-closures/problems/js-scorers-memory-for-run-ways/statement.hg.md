Ek scorer ginta hai ki batter `balls` balls mein theek `runs` runs kitne tareekon se bana sakta hai. Batter ke paas shots ki ek fixed list hai, aur har ball us list ka ek shot hoti hai. Balls ka order matter karta hai. Ginti modulo `1000000007` rakhi jaati hai.

Ginne wala function pehle se likha hai. Uska roop `ways(self, balls, runs)` hai, aur chhota case chahiye to wo `self(...)` call karta hai. Bina yaaddasht ke ye bahut slow hai.

**Function `memoize(fn)` likho.** Ye ek naya function `memo` lautata hai. Call `memo(a, b)` ko `fn(memo, a, b)` lautana hai, par har pair `(a, b)` ke liye `fn` **sirf ek baar** chal sakta hai. Usi pair ki agli calls saved answer lautati hain, tab bhi jab wo answer `0` ho. `memoize` se bane har function ki **apni** yaaddasht hoti hai.

Program dono batters ke liye ek-ek memo banata hai. Har sawaal par wo answer print karta hai aur ye bhi ki use nikaalte waqt `fn` kitni baar chala.
