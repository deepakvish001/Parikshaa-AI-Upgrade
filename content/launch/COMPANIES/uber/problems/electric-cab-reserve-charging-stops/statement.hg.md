Battery me `B` units aate hain aur shift full battery se shuru hoti hai. Rides kram se aati hain, ride `i` me `d` units lagte hain. Kisi ride ke baad battery me **`R` units se kam kabhi nahi** hone chahiye. **Charging stops ki ginti, ki gayi rides ki ginti, aur ant me bacha charge batao.**

Har request ke liye, kram se:

1. Agar `d + R > B`, to ride **decline**. Kuch nahi badalta.
2. Warna agar `charge - d < R`, to pehle **ek charging stop**, jo battery ko `B` tak bharta hai.
3. Phir ride karo; charge `d` se ghatta hai.

Aur kisi samay charging nahi hoti, isliye aakhri ride ke baad stop nahi.

Function `runShift(B, R, d)` likho (Python aur C me: `run_shift`) jo ye teen numbers lautaye.
