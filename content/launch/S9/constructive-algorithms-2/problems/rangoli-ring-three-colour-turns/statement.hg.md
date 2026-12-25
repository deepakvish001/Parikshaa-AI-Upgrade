Diwali par Meera `n` pankhudiyon (petals) ka ek gol rangoli ring banati hai, clockwise numbered. Petal `n` petal `1` ko chhooti hai. Har petal ko teen me se ek rang milta hai: `R`, `Y` ya `G`, aur **chhoone wali do petals ka rang alag hona chahiye**.

Poore ring par ek baar clockwise chalo, saare `n` chhoone wale jodon par se. `R`→`Y`, `Y`→`G` ya `G`→`R` wala step **forward** hai. Baaki har step **backward** hai. **Turn score** hai forward steps ki ginti minus backward steps ki ginti.

Kuch petals pehle se rangi hui hain aur badli nahi ja sakti. `.` matlab khaali petal.

**Har khaali petal ko aise rango ki turn score theek `d` ho, ya batao ki ye nahi ho sakta.** Koi bhi sahi painting chalegi.

Function `paintRing(n, d, ring)` likho (Python aur C me: `paint_ring`). Ye length `n` ki poori string lautata hai, ya khaali string agar koi painting nahi hai.
