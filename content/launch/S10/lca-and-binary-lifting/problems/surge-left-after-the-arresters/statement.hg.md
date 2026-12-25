Gaon ki line ke poles ek tree banate hain jisme `n` poles hain. Pole `1` substation par hai, aur baaki har pole `i` pole `parent[i]` se juda hai. Har pole par ek surge arrester hai jiski rating `rating[i]` hai.

Bijli girne se pole `u` par `w` volts ka surge aata hai. Surge substation ki taraf daudta hai aur arresters ko ek-ek karke paar karta hai: sabse pehle pole `u` wala, sabse aakhir me pole `1` wala. Arrester tabhi kaam karta hai jab surge **uski rating ke barabar ya usse zyada** ho. Tab wo rating ke poore multiples phenk deta hai: `s` ka surge `s mod rating` ban jaata hai.

**Har strike ke liye batao ki pole `1` ke baad kitne volts bachte hain.** Strikes ek doosre se alag hain.

Function `surgeLeft(n, parent, rating, strikes)` likho (Python aur C me: `surge_left`) jo har strike ke liye ek number lautaye.
