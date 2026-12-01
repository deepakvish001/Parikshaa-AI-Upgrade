Pushkar mele me ek giant wheel hai jisme `n` cabins ek gol ghere me hain. Har cabin par ek number wala sticker hai, aur do cabins ka sticker same ho sakta hai. Ride se pehle Tara gate par khadi hokar stickers likhti hai, gate wale cabin se shuru karke ghere me aage: ye list `a` hai. Ride ke baad wo phir yahi karti hai: ye list `b` hai.

Wheel sirf ghoom sakta hai. Agar wo `k` cabins ghooma, to jo cabin `k` jagah aage tha wo ab gate par hai, isliye `b` = `a` ko **`k` se left rotate kiya hua**: har `i` ke liye `b[i] = a[(i + k) % n]`. Par shayad ride ke beech kisi ne sticker badal diya, aur tab koi ghumaav `b` ko samjha nahi sakta.

**Har ride ke liye `YES` aur sabse chhota `k ≥ 0` print karo jisse `b` = `a` ko `k` se left rotate kiya hua ho, ya `NO` agar aisa koi `k` nahi.**

Do functions likho. `matchesAt(a, b, k)` true lautata hai jab har `i` ke liye `b[i] == a[(i + k) % n]` ho. `findRotation(a, b)` `0` se `n - 1` tak ka sabse chhota match karne wala `k` lautata hai, ya `-1` agar koi nahi. Aas-paas ka program rides padhta hai aur `YES k` ya `NO` print karta hai.

Jab stickers repeat hote hain, to ek se zyada `k` chal sakte hain; sabse chhota print karo. Agar `a` aur `b` barabar hain, to jawab `YES 0` hai.
