Jodhpur ki ek badi shaadi ke liye tent house ne sadak ke kinaare ek line me `n` **shamiane** lagaye hain. Bagal se dekhne par shamiana `i` `h[i]` oonchai par ek seedhi chhat hai jo sadak ko position `l[i]` se position `r[i]` tak dhakti hai: har point `x` jisme `l[i] ≤ x < r[i]`. Shamiane overlap kar sakte hain, aur ooncha shamiana neeche wale ke upar khada ho sakta hai.

Decorator chhaton ki **outline** ke saath lights ki ek lambi ladi latkaana chahta hai: sadak ke har point par, uske upar ki **sabse oonchi** chhat ki oonchai par, ya jahan chhat nahi wahan zameen par (oonchai `0`).

Outline uske **key points** se batayi jaati hai: wo positions jahan uski oonchai **badalti** hai. Key point `x h` ka matlab hai ki position `x` se aage outline agle key point tak oonchai `h` par hai.

**Key points ki ginti print karo, aur phir key points left se right, har line par ek.** Aakhri key point ki oonchai hamesha `0` hai. Jis position par oonchai nahi badalti wo key point nahi, chahe wahan koi chhat shuru ya khatam ho.

Udaharan ke liye, shamiane `1 5 3`, `2 4 6`, `6 8 2` aur `7 9 2` ke saath, outline 1 se oonchai 3 par hai, 2 par 6 tak chadhti hai, 4 par 3 aur 5 par 0 tak girti hai, 6 par 2 tak chadhti hai, aur 9 par 0 tak girti hai. 7 aur 8 par oonchai 2 hi rehti hai, to wo key points nahi.

Function `roofOutline(tents)` likho, jo key points lautata hai. Python aur C me naam `roof_outline` hai. `100000` tak shamianon ke saath har position ke liye har shamiana dekhna bahut hi dheema hai.
