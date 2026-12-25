Ek postal department me `n` post offices hain, number `0, 1, ..., n - 1`. Ek software bug ki wajah se office `x` har aane wala parcel office `(k * x) mod n` ko bhej deta hai. Wo wahi office bhi ho sakta hai. Parcel kabhi deliver nahi hote, bas aage badhte rehte hain.

**Round** offices ka wo group hai jisme parcel baar baar, hamesha, usi kram me ghoomta rehta hai. Jo office khud ko hi bhejta hai, wo ek office ka round hai.

**Do numbers batao: kitne alag rounds hain, aur kisi parcel ko kisi round wale office tak pehli baar pahunchne me zyada se zyada kitne forwards lag sakte hain.** Jo parcel round ke andar hi shuru hota hai, use 0 forwards lagte hain.

Tumhare paas `t` alag cases hain. Function `parcelRounds(n, k)` likho (Python aur C me: `parcel_rounds`) jo ek case ke dono numbers lautaye.
