Pole `u` par har strike ke liye nikaalo ki surge pole `1` paar karne ke baad kitne volt bachte hain.

`n` poles ek tree hain. Pole `1` substation par hai, aur har doosra pole `i` pole `parent[i]` se juda hai. Har pole par `rating[i]` wala arrester hai.

`w` volt ka surge pole `u` se shuru hokar pole `1` ki taraf jaata hai, arresters ek-ek karke: pehle `u` wala, aakhir me pole `1` wala. Arrester tabhi kaam karta hai jab surge **uski rating jitna ya zyada** ho. Tab `s` ka surge `s mod rating` ban jaata hai.

**Pole `1` ke baad bache volt lautao.** Strikes alag-alag hain.

Function `surgeLeft(n, parent, rating, strikes)` likho (Python aur C me: `surge_left`) jo har strike ka ek number lautaye.
