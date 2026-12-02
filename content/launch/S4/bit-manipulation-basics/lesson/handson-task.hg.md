Ek school hall me 62 exam seats ki ek row hai, 0 (darwaze wali seat) se 61 tak numbered. Seating plan 1 number x hai: **x ka bit i 1 hai jab seat i bhari hai**, aur bits 0 se gine jaate hain, sabse neeche ka bit. Exam ka rule hai ki koi 2 padosi seats dono bhari nahi ho sakti.

Tumhe q plans milte hain. **Har plan ke liye `OK` print karo agar koi 2 padosi seats dono bhari nahi hain. Warna `CLASH i` print karo, jahan i sabse chhota seat number hai jiske liye seats i aur i + 1 dono bhari hain.**

Input me pehli line par q hai, phir q lines jinme har ek me 1 number x hai. 1 ≤ q ≤ 10^4 aur 0 ≤ x < 2^62. q lines print karo.

Plans `5 6 0 42` ke liye `OK`, `CLASH 1`, `OK` aur `OK` print karo. 5 = `101` seats 0 aur 2 leta hai, beech me seat 1 khaali. 6 = `110` seats 1 aur 2 leta hai, to clash seat 1 se shuru hota hai. 0 khaali hall hai. 42 = `101010` seats 1, 3 aur 5 leta hai. 3072 = 2^11 + 2^10 ke liye `CLASH 10` print karo.

Ise lesson ke tools se karo, har plan par O(1) me. x ko 1 se daayen shift karo: tab `x >> 1` ka bit i seat i + 1 hai. To `x & (x >> 1)` me bit i theek tab set hai jab seats i aur i + 1 dono bhari hain. Agar wo 0 hai, to `OK` print karo. Agar nahi, to sabse chhota aisa i uska sabse neeche ka set bit hai: `__builtin_ctzll`. x 2^31 se upar ho sakta hai, to sab kuch `long long` me rakho aur `ll` wala builtin use karo. Starter input padhta hai; `OK` print karne wali line badlo.
