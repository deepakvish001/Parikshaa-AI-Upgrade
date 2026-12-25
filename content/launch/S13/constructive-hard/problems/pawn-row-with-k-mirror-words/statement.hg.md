Madurai ka ek chess club apni deewar ko `n` pawns ki ek line se sajata hai. Club ke paas poora set hai, isliye theek aadhe white (`0`) aur aadhe black (`1`) hone chahiye. Line ko `0` aur `1` ki string ki tarah likhte hain, aur `n` even hai.

Line ka **mirror word** ek non-empty string hai jo dono taraf se same padhi jaati hai aur line me kahin saath-saath khade pawns ki tarah aati hai. Barabar strings ek hi baar gini jaati hain, chahe kitni baar aayein. Jaise `0110` ke mirror words `0`, `1`, `11` aur `0110` hain, yaani 4.

**Har order ke liye `n` pawns ki aisi line dhoondho jisme theek `n / 2` zeros, theek `n / 2` ones aur theek `k` alag mirror words hon, ya batao ki aisi koi line nahi hai.** Agar kai lines hon, to koi bhi ek print karo.

Function `pawnRow(n, k)` likho (Python aur C me: `pawn_row`) jo line lautaye, ya string ki tarah `-1`.
