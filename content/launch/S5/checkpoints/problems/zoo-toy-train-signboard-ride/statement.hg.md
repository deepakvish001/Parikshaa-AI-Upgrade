Ek zoo me `n` enclosures hain, `1` se `n` tak numbered. Ek toy train ek enclosure se agle par jaati hai. Enclosure `i` ka signboard batata hai ki uske baad train kahan jaayegi: `next[i]`. Agar `next[i] = 0` hai, to train exit gate se bahar chali jaati hai aur ride khatam.

Enclosure `i` dekhne par bachche ko `star[i]` stars milte hain. Train **jitni baar** kisi enclosure par aati hai, utni baar uske stars milte hain.

Ride enclosure `start` se shuru hoti hai, aur wo pehla visit gina jaata hai. Bachche ke ticket me zyada se zyada `k` visits hain. To ride `k` visits ke baad rukti hai, ya usse pehle exit gate par.

**Bachche ko kul kitne stars milte hain, ye batao.**

Function `rideStars(start, k, next, star)` likho (Python aur C me: `ride_stars`) jo total lautaye. Arrays index 1 se shuru hote hain. C++, Java, C aur JavaScript me signboard array ka naam `nxt` hai.
