**Ring ki har khaali petal ko aise rango ki turn score theek `d` ho, ya batao ki ye nahi ho sakta.** Koi bhi sahi painting chalegi.

- Ring me `n` petals hain, clockwise numbered. Petal `n` petal `1` ko chhooti hai.
- Har petal ko `R`, `Y` ya `G` milta hai, aur **chhoone wali do petals ka rang alag hona chahiye**.
- Saare `n` chhoone wale jodon par ek baar clockwise chalte hue, `R`→`Y`, `Y`→`G` ya `G`→`R` wala step **forward** hai. Baaki har step **backward**.
- **Turn score** forward steps minus backward steps hai.
- Pehle se rangi petals badli nahi ja sakti. `.` matlab khaali petal.

Function `paintRing(n, d, ring)` likho (Python aur C me: `paint_ring`). Ye length `n` ki poori string lautata hai, ya khaali string agar koi painting nahi.
