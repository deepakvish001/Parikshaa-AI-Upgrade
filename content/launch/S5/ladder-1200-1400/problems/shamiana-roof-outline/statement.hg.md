Ek road par `n` shamiane hain. Shamiana `i` height `h[i]` ki flat chhat hai, har us point `x` par jahan `l[i] ≤ x < r[i]`. Shamiane overlap kar sakte hain.

**Outline** road ke har point par uske upar ki **sabse unchi** chhat ki height hai, ya `0` jahan koi chhat nahi. Uske **key points** wo positions hain jahan height **badalti** hai: key point `x h` ka matlab `x` se aage agle key point tak outline ki height `h` hai.

**Key points ki ginti print karo, phir left se right key points, ek line me ek.** Aakhri ki height hamesha `0` hoti hai. Jahan height nahi badalti wo key point nahi, chahe wahan koi chhat shuru ya khatam ho.

Jaise shamiane `1 5 3`, `2 4 6`, `6 8 2` aur `7 9 2` me outline 1 se 3 par hai, 2 par 6 tak uthti hai, 4 par 3 aur 5 par 0 ho jaati hai, 6 par 2 tak uthti hai, aur 9 par 0. 7 aur 8 par height 2 hi rehti hai, isliye wo key points nahi.

`roofOutline(tents)` function likho (Python aur C me: `roof_outline`) jo key points lautaaye. `100000` shamianon tak, har position ke liye har shamiana dekhna bahut slow hai.
