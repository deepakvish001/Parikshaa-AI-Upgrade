Kishan ke bhatte me `k` grades ki eentein hain, `0` se `k − 1` tak number ki hui. Grade `g` ki `stock[g]` eentein hain.

`n` kharidaar hain. Kharidaar `i` ko zyada se zyada `need[i]` eentein chahiye aur wo sirf kuch grades leta hai, jo ek number `mask[i]` se bataye gaye hain: grade `g` tab chalta hai jab `mask[i]` ka bit `g` 1 ho. Kharidaar ko kai chalne wale grades ki eentein mil sakti hain, aur zaroorat se kam bhi mil sakti hain. Ek eent sirf ek kharidaar ko bikti hai.

Kishan `q` alag alag sawaal poochta hai. Har sawaal ek jodi `g v` hai: **agar grade `g` ka stock `v` hota (baaki stock waise hi), to wo kul zyada se zyada kitni eentein bech sakta tha?** Koi sawaal agle sawaal ke liye kuch nahi badalta.

Function `whatIf(k, stock, buyers, questions)` likho (Python aur C me: `what_if`) jo `q` jawab usi kram me lautaye.
