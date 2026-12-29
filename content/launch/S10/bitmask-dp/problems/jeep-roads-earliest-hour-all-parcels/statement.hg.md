Jeeps se saare parcels deliver hone ka sabse pehla hour batao.

- `n` parcels aur `m` jeeps hain. Time hour `0` se shuru hota hai.
- Jeep `j` hour `a[j]` se free hai. Wo **ek baar me ek parcel** le jaati hai, har ek theek `s[j]` ghante (aana-jaana). Yani `k` parcels wali jeep kam se kam hour `a[j] + k · s[j]` par khatam karti hai.
- `p[i]` ka bit `j - 1` `1` hai agar jeep `j` parcel `i` le ja sakti hai. Parcel ek hi baar jaata hai.

**Wo sabse chhota hour batao jab tak saare parcels deliver ho jaayein.** Parcel tab ginta hai jab jeep us par poore `s[j]` ghante laga chuki ho. Koi parcel koi jeep na le ja sake to `-1` print karo.

Function `earliestHour(m, s, a, p)` likho (Python aur C me: `earliest_hour`).
