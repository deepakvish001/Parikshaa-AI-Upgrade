Hospital ward mein patients call button kai baar dabaate hain. Nurse ki bell ek bed ke **presses ke ek burst par ek baar** bajni chahiye, har press par nahi.

**`makeBell(wait, maxWait, setTimer, clearTimer, ring)` likho.** Ye teen functions wala object return karta hai:

- `press(bed)`: is bed se ek press. Agar bed wait nahi kar raha, to naya burst shuru hota hai.
- `cancel(bed)`: is bed ka burst bhool jao, bina ring ke. Agar bed wait nahi kar raha, to kuch mat karo.
- `pending()`: kitne beds wait kar rahe hain.

Burst `ring(bed, count)` bulakar khatam hota hai, jahan `count` usmein presses ki sankhya hai. Ye tab hota hai jab aakhri press ke baad bed `wait` ms chup raha, ya burst ke pehle press ke `maxWait` ms baad, **jo pehle aaye**. Beds ek doosre par asar nahi daalte.

`setTimer(fn, ms)` program ki apni clock ke `ms` milliseconds baad `fn` chalata hai aur ek id deta hai. `clearTimer(id)` use rokta hai; jo id chal chuki hai wo ignore hoti hai. Asli clock ya `setTimeout` use mat karo.

Jo timer kisi press ya cancel wale millisecond par hi due hai, wo us se **pehle** chalta hai.
