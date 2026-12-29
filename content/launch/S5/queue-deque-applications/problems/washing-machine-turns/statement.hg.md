`n` students ek washing machine share karte hain, minute 0 par line order `1, 2, …, n`. Har baari zyada se zyada `s` minute ki. Student `i` ko kul `p_i` minute chahiye. Baari ke baad kaam bacha ho to wo peechhe jaati hai; baari ke beech khatam ho to chali jaati hai aur agli usi minute shuru karti hai. Badalne me koi time nahi.

**Har student ke liye wo minute print karo jab uski dhulai khatam hoti hai.**

`s` aur `p_i` `10^9` tak hain, isliye lagbhag `2 · 10^12` baariyan ho sakti hain, ek ek chalane ke liye bahut zyada. `finishTimes(p, s)` function likho (Python aur C me: `finish_times`). Queue use karo, aur jin rounds me koi khatam nahi hota unhe ek saath paar karo. Times `2^31` paar kar sakte hain: 64-bit integers use karo.
