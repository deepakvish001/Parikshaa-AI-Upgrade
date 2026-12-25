Ek screening tunnel ke dono siron par ek counter hai. Entry counter ne wo seconds `in[1] < in[2] < ... < in[n]` likhe jin par `n` bags andar gaye. Exit counter ne wo seconds `out[1] < out[2] < ... < out[n]` likhe jin par bags bahar aaye. Koi bhi counter tag nahi padhta.

Andar bags ek doosre se aage nikal sakte hain, lekin har bag tunnel me **kam se kam `a` aur zyada se zyada `b` seconds** rehta hai. Ek **explanation** har entry ko apni ek exit reading deta hai (har exit reading theek ek baar use hoti hai) taaki har bag ka rukna `a` se `b` seconds ke beech ho.

**Har entry `i` ke liye wo sabse chhota aur sabse bada index `j` batao jiske liye koi explanation entry `i` ko `out[j]` deta ho.** Agar dono logs ka koi explanation hi nahi hai, to jawab bas `-1` hai.

Function `possibleReadings(n, a, b, in, out)` likho (Python aur C me: `possible_readings`). Ye indexes ki do lists lautata hai, ya batata hai ki koi explanation nahi hai.
