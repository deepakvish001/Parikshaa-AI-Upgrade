Har Sunday Arjun Nashik ke paas apne gaon se ghat road par cycle chala kar pahadi mandir tak jaata hai. Road par `n` nishaan wale points hain, number `0` se `n − 1` tak, aur point `i` ki height `h[i]` metres hai. Arjun point `0` se shuru karta hai aur order me point-dar-point chalta hai.

Point `i` se point `i + 1` jaate waqt:

- agar `h[i + 1] ≤ h[i]` hai, to road seedhi hai ya neeche jaati hai, aur chalna **free** hai;
- agar `h[i + 1] > h[i]` hai, to ye `d = h[i + 1] − h[i]` metres ki **chadhai** hai. Arjun iske liye do me se ek tareeke se pay karta hai: ya `d` units energy kharch karta hai, ya guzarte tractor ko pakad leta hai, jo use bina energy ke poori chadhai upar kheench deta hai.

Arjun ke paas `E` units energy hai aur poori ride me wo zyada se zyada `k` **tows** le sakta hai. Har chadhai ke liye wo samajhdaari se chunta hai ki kaise pay kare.

**Do numbers print karo: sabse door point jahan tak Arjun pahunch sakta hai, aur wo sabse kam energy jo use apne `k` tows ke saath aakhri point `n − 1` tak pahunchne ke liye chahiye.**

Agar sabse pehli chadhai hi bahut mushkil hai, to pehla number `0` hai. Agar har chadhai ko tow mil sakta hai, to doosra number `0` hai.

Functions `furthestPoint(h, E, k)` aur `leastEnergy(h, k)` likho (Python aur C me: `furthest_point`, `least_energy`). Road par `10^5` points ho sakte hain, aur doosra number `2^31` paar kar sakta hai: 64-bit integers lo.
