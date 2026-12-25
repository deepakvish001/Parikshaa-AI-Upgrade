Road head ke post office me pahadi gaon ke liye `n` parcels aur `m` jeeps hain. Time hour `0` se shuru hota hai.

Jeep `j` hour `a[j]` se free hai. Phir wo **ek baar me ek parcel** le jaati hai, aur har parcel par use theek `s[j]` ghante lagte hain (upar jaana aur wapas aana). Yaani `k` parcels le jaane wali jeep kam se kam hour `a[j] + k · s[j]` par khatam karti hai.

Har jeep har sadak par nahi chal sakti. Parcel `i` ka ek number `p[i]` hai: `p[i]` ka bit `j - 1` `1` hai agar jeep `j` use le ja sakti hai. Parcel ek hi baar, inme se ek jeep le jaati hai.

**Wo sabse chhota hour batao jab tak saare parcels deliver ho sakte hain.** Parcel deliver tab maana jaata hai jab uski jeep us par poore `s[j]` ghante laga chuki ho. Agar koi parcel koi bhi jeep nahi le ja sakti, to `-1` print karo.

Function `earliestHour(m, s, a, p)` likho (Python aur C me: `earliest_hour`).
