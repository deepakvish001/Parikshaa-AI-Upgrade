Guwahati ka ek courier hub parcels ko zone dar zone load karta hai. Har parcel ka ek id aur 0 se 999 tak ka ek delivery zone hai. Loaders ko parcels badhte zone order me chahiye, aur **same zone wale parcels ko wahi order rakhna chahiye jis me wo aaye**, yaani input order. **Parcels us order me print karo, phir un alag zones ki ginti jinme kam se kam 1 parcel hai.**

Input me 1 line par n hai, phir n lines, har ek me ek id aur ek zone, 1 space se alag. 1 ≤ n ≤ 10^4, zone 0 se 999 tak ka integer hai, aur id 1 se 10 lowercase letters ya digits hai; 2 parcels ka id same ho sakta hai. n lines print karo, har ek me id aur uska zone, aur phir 1 line me use hue zones ki ginti.

6 parcels `tv7 302`, `fan2 110`, `mug9 302`, `bat1 45`, `pen4 110`, `box3 302` ke liye 6 lines par `bat1 45`, `fan2 110`, `pen4 110`, `tv7 302`, `mug9 302`, `box3 302` print karo, phir `3`: zones 45, 110 aur 302 use hue hain, aur zone 302 ke andar parcels aane ke order me rehte hain.

Stable counting sort use karo: har zone ke parcels gino, prefix sums se counts ko start places me badlo, phir parcels par **baayen se daayen** chalo aur parcel i ko `start[zone[i]]++` par rakho. Use hue zones ki ginti un zones ki ginti hai jinka count 0 se zyada hai. Starter input padhta hai; wo line badlo jo sirf ginti print karti hai. Yahan library `stable_sort` bhi pass ho jaata, par counting sort likho: ye O(n + 1000) hai.
