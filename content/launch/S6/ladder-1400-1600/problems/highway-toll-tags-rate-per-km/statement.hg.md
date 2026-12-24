Ek truck ko town `1` se town `n` tak jaana hai. `m` do-tarfa highways hain, aur highway `u v len` `len` km lambi hai.

Highway toll per km lagta hai, us **tag** ke rate se jo truck ke paas hai. Shuru me uske paas basic tag hai, jiska rate `10` rupaye per km hai.

Kuch towns me tag shop hai. Town `i` ki shop `r[i]` rupaye per km rate wala tag `c[i]` rupaye me bechti hai. Jis town me `r[i] = 0` hai wahan shop nahi. Shop wale town me truck wo tag khareed sakta hai. Naya tag purane ko **replace** karta hai, purana phenk diya jaata hai. Khareedna zaroori kabhi nahi.

**Is safar ke tag prices aur tolls ka sabse chhota total batao, ya `-1` agar town `n` tak pahunch nahi sakte.** Towns aur highways ek se zyada baar use ho sakte hain.

Function `cheapestTrip(n, rate, price, roads)` likho (Python aur C me: `cheapest_trip`).
