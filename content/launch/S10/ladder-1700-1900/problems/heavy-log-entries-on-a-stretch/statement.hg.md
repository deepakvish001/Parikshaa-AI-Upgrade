Loading belt par `n` bags ek line me rakhe hain, number `1` se `n`. Bag `i` flight `f[i]` ka hai aur uska wazan `w[i]` hai.

Ek shift me loader sirf bags `l` se `r` uthata hai, left se right ek ek karke. Wo kisi bag ko apne register me tab likhta hai jab wo is shift me **usi flight ke pehle uthaye har bag se strictly bhaari** ho. Isliye shift me har flight ka pehla bag hamesha likha jaata hai. Bag `l` se pehle kisi aur ke uthaye bags nahi gine jaate.

**Har `q` shifts `l r` ke liye batao ki wo register me kitne bags likhta hai.**

Function `heavyLog(flight, weight, queries)` likho (Python aur C me: `heavy_log`) jo har shift ke liye ek number lautaye.
