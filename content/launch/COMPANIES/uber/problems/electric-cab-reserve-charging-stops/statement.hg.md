Sunita electric cab chalati hai. Full battery me `B` units aate hain, aur shift wo full battery se shuru karti hai. Ride requests ek ke baad ek aati hain, aur ride `i` me `d` units lagte hain.

Company ka safety rule hai: kisi ride ke baad battery me **`R` units se kam kabhi nahi** hone chahiye. Har request ke liye, kram se:

1. Agar full battery bhi ise safely nahi kar sakti (`d + R > B`), to wo ise **decline** karti hai. Kuch nahi badalta.
2. Warna, agar abhi ka charge kaafi nahi hai (`charge - d < R`), to pehle wo **ek charging stop** leti hai, jo battery ko `B` tak bhar deta hai.
3. Phir wo ride karti hai, aur charge `d` se ghat jaata hai.

Wo kisi aur samay charge nahi karti, isliye aakhri ride ke baad koi stop nahi hota.

**Charging stops ki ginti, ki gayi rides ki ginti, aur ant me bacha charge batao.**

Function `runShift(B, R, d)` likho (Python aur C me: `run_shift`) jo ye teen numbers lautaye.
